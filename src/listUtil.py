# -*- coding: utf-8 -*-
"""
列出目录 ./system-design/ 下的文件，并按顺序生成 markdown 链接列表。
仅列出文件（不进入子目录）。文件名显示为去掉扩展名的基名，
链接指向 ./system-design/<原文件名>（保留扩展名）。
默认按 Unicode 字典序排序（中文按拼音/Unicode 顺序）。
"""

from pathlib import Path

# 要处理的目录（相对路径）
TARGET_DIR = Path("./system-design/")

# 输出文件（可改成 None 表示只打印到控制台）
OUTPUT_FILE = "summary.md"  # 例如 "system_design_list.md" 或 None

def make_md_list(target_dir: Path):
    if not target_dir.exists():
        raise FileNotFoundError(f"目录不存在: {target_dir}")
    if not target_dir.is_dir():
        raise NotADirectoryError(f"不是目录: {target_dir}")

    # 列出目录下的文件（不包含目录），按名字排序
    files = [p for p in target_dir.iterdir() if p.is_file()]
    files.sort(key=lambda p: p.name)  # 按文件名排序（Unicode）

    lines = []
    for p in files:
        # 使用文件基名作为显示文本（去掉扩展名）
        display_name = p.stem
        # 使用相对路径（保持目录名和原文件名）
        rel_path = f"./{target_dir.as_posix().rstrip('/')}/{p.name}"
        # 生成 Markdown 行
        lines.append(f"- [{display_name}]({rel_path})")

    return "\n".join(lines)

if __name__ == "__main__":
    try:
        md_text = make_md_list(TARGET_DIR)
        if OUTPUT_FILE:
            Path(OUTPUT_FILE).write_text(md_text, encoding="utf-8")
            print(f"已写入: {OUTPUT_FILE}")
        else:
            print(md_text)
    except Exception as e:
        print("出错：", e)