import http.server
import socketserver
import os
import webbrowser
import sys

PORT = 3000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def start_server():
    os.chdir(DIRECTORY)
    server_address = ("", PORT)
    
    try:
        with socketserver.TCPServer(server_address, Handler) as httpd:
            url = f"http://localhost:{PORT}"
            print("=" * 60)
            print("  🌱 TANI PUPUK - SERVER WEB RESMI PERTANIAN")
            print("=" * 60)
            print(f"  Server berjalan di : {url}")
            print(f"  Direktori          : {DIRECTORY}")
            print("  Tekan Ctrl+C untuk menghentikan server.")
            print("=" * 60)
            httpd.serve_forever()
    except OSError as e:
        if e.errno == 98 or "address already in use" in str(e).lower() or "10048" in str(e):
            alt_port = 8080
            print(f"Port {PORT} sedang digunakan, mencoba port {alt_port}...")
            with socketserver.TCPServer(("", alt_port), Handler) as httpd:
                url = f"http://localhost:{alt_port}"
                print(f"Server berjalan di: {url}")
                httpd.serve_forever()
        else:
            raise

if __name__ == "__main__":
    start_server()
