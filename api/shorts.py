from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json

videos_db = [
    {
        "id": 1,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        "title": "Big Buck Bunny",
        "tags": ["animation", "comedy", "adventure"],
        "isLiked": False
    },
    {
        "id": 2,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        "title": "Elephants Dream",
        "tags": ["animation", "surreal", "experimental"],
        "isLiked": False
    },
    {
        "id": 3,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        "title": "For Bigger Blazes",
        "tags": ["action", "adventure", "nature"],
        "isLiked": False
    },
    {
        "id": 4,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        "title": "For Bigger Escapes",
        "tags": ["travel", "adventure", "scenic"],
        "isLiked": False
    },
    {
        "id": 5,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        "title": "For Bigger Fun",
        "tags": ["entertainment", "fun", "adventure"],
        "isLiked": False
    },
    {
        "id": 6,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        "title": "For Bigger Joyrides",
        "tags": ["action", "sports", "extreme"],
        "isLiked": False
    },
    {
        "id": 7,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        "title": "For Bigger Meltdowns",
        "tags": ["action", "sports", "extreme"],
        "isLiked": False
    },
    {
        "id": 8,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        "title": "Sintel",
        "tags": ["animation", "fantasy", "drama"],
        "isLiked": False
    },
    {
        "id": 9,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        "title": "Subaru Outback Adventure",
        "tags": ["automotive", "adventure", "nature"],
        "isLiked": False
    },
    {
        "id": 10,
        "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        "title": "Tears of Steel",
        "tags": ["scifi", "action", "drama"],
        "isLiked": False
    }
]

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed_url = urlparse(self.path)
        path = parsed_url.path
        query_params = parse_qs(parsed_url.query)
        
        if path == '/api/shorts':
            filtered_videos = videos_db[:]
            
            search = query_params.get('search', [None])[0]
            if search:
                search_lower = search.lower()
                filtered_videos = [
                    video for video in filtered_videos
                    if search_lower in video['title'].lower()
                ]
            
            tag = query_params.get('tag', [None])[0]
            if tag:
                tag_lower = tag.lower()
                filtered_videos = [
                    video for video in filtered_videos
                    if any(tag_lower in t.lower() for t in video['tags'])
                ]
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            self.end_headers()
            self.wfile.write(json.dumps(filtered_videos).encode())
        else:
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"error": "Not found"}).encode())
    
    def do_POST(self):
        parsed_url = urlparse(self.path)
        path = parsed_url.path
        
        if path.startswith('/api/shorts/') and path.endswith('/like'):
            video_id_str = path.split('/')[3]
            try:
                video_id = int(video_id_str)
                
                for video in videos_db:
                    if video['id'] == video_id:
                        video['isLiked'] = not video['isLiked']
                        
                        self.send_response(200)
                        self.send_header('Content-type', 'application/json')
                        self.send_header('Access-Control-Allow-Origin', '*')
                        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
                        self.end_headers()
                        self.wfile.write(json.dumps(video).encode())
                        return
                
                self.send_response(404)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Video not found"}).encode())
            except ValueError:
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Invalid video ID"}).encode())
        else:
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"error": "Not found"}).encode())
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
