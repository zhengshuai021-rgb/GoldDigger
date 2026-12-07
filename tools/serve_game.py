# -*- coding: utf-8 -*-
"""黄金矿工本地游戏服务器（禁缓存版）。

替代裸 `python -m http.server`：给每个响应加 no-store 头，
保证浏览器永远拉最新构建（Cocos bundle 文件名不带 hash，会被浏览器缓存旧版）。

用法：python serve_game.py   （Ctrl+C 或关窗口停止）
"""
import functools
import http.server
import os

PORT = 8144
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()


def main():
    try:
        server = http.server.ThreadingHTTPServer(
            ('127.0.0.1', PORT),
            functools.partial(NoCacheHandler, directory='.'))
    except OSError as e:
        if e.errno == 10048:  # 端口被占
            print(f'端口 {PORT} 已被占用：可能旧服务器还在运行。')
            print('先双击 停止游戏.bat，或手动关闭标题为 goldDigger-Server 的窗口，再试。')
        else:
            raise
        input('按回车退出...')
        return
    print(f'黄金矿工服务器已启动: http://127.0.0.1:{PORT}')
    print('（禁缓存模式，每次都加载最新构建；关闭本窗口或按 Ctrl+C 停止）')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\n服务器已停止')


if __name__ == '__main__':
    main()
