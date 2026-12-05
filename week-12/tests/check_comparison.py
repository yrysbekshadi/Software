from pathlib import Path
import base64, gzip
here = Path(__file__).resolve()
packed = here.with_name(here.name + ".gz.b64").read_text(encoding="ascii")
source = gzip.decompress(base64.b64decode(packed)).decode("utf-8")
namespace = {"__name__": "__main__", "__file__": str(here)}
exec(compile(source, str(here), "exec"), namespace)
