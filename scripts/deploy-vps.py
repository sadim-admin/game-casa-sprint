"""Publish the committed dist/ tree to the Casa Sprint Nginx document root on Linux."""
import ctypes
import os
from pathlib import Path
import subprocess
import tempfile

repo = Path(__file__).resolve().parents[1]
revision = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=repo, text=True).strip()
document_root = repo / "public"
with tempfile.TemporaryDirectory(prefix=".casa-release-", dir=repo) as staging:
    # Extract the tested commit, independent of any later edits to the working tree.
    with subprocess.Popen(["git", "archive", revision, "dist"], cwd=repo, stdout=subprocess.PIPE) as archive:
        subprocess.run(["tar", "-x", "-C", staging], stdin=archive.stdout, check=True)
        if archive.wait():
            raise RuntimeError("Could not read the committed dist/ tree")
    candidate = Path(staging) / "dist"
    if not (candidate / "index.html").is_file():
        raise RuntimeError("Release has no index.html")
    if document_root.exists():
        # Exchange both directory names in one syscall. In-flight requests can finish on the old files.
        rename = ctypes.CDLL(None, use_errno=True).renameat2
        at_fdcwd, rename_exchange = -100, 2
        if rename(at_fdcwd, os.fsencode(candidate), at_fdcwd, os.fsencode(document_root), rename_exchange):
            error = ctypes.get_errno()
            raise OSError(error, os.strerror(error))
    else:
        candidate.rename(document_root)
print(f"Published {revision} to {document_root}")
