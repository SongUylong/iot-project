"""Shows the built site on this Mac: python3 site/serve.py [port] [hours]. Always sends the newest files, and stops by itself."""
import functools, http.server, os, sys, threading
port, hours = int((sys.argv[1:] or [8080])[0]), float((sys.argv[2:] or [8])[0])
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Cache-Control', 'no-cache'); super().end_headers()
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer): request_queue_size = 128      # a browser opens many connections at once
s = S(('127.0.0.1', port), functools.partial(H, directory=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dist')))
threading.Timer(hours * 3600, lambda: os._exit(0)).start(); print(f'http://127.0.0.1:{port}', flush=True); s.serve_forever()
