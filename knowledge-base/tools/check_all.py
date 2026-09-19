# -*- coding: utf-8 -*-
"""学科知识库 · 一键验收（顺序执行全部检查，汇总结论）

用法：  python tools/check_all.py

包含：
  1) tools/verify.py         静态验收（JS 语法 / 链接锚点 / SVG / 标签配平 / 关键内容 / 数据完整性 / 统计）
  2) tools/check_data.js     数据自检（35 学科 / 9 门类 / 经典文献 / spoke 专卷 / 字段齐备）
  3) tools/check_depth.js    深度完整度 linter（统一 schema 计数；pilot 学科断言达标；分层覆盖率）
  4) tools/check_kb.js       数学卷知识库完整性（锚点唯一 / 索引完备 / 术语表 / 定理索引 / 脚本一致）
  5) tools/smoke_subjects.py 35 学科真实渲染冒烟
  6) tools/smoke_pages.py    全站页面真实执行冒烟
  7) tools/browser_test.js   真实浏览器验收（系统 Chrome/Edge + CDP，无需下载）
                             退出码 2 表示环境无浏览器，记为「跳过」而非失败
  8) tools/check_platform.js 跨平台 UI 验收（11 页 × 7 档宽度 = 77 组合）
                             P0 布局破损（横向溢出 / 元素未容纳）判失败；
                             P1（触控目标 <32px、字号 <11.5px）只提示
"""
import os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
KB = os.path.abspath(os.path.join(HERE, os.pardir))
PY = sys.executable
NODE = "C:/Users/pc/.workbuddy/binaries/node/versions/22.22.2-3/node.exe"

STEPS = [
    ("静态验收 verify.py", [PY, os.path.join(HERE, "verify.py")], PY),
    ("数据自检 check_data.js", [NODE, os.path.join(HERE, "check_data.js")], NODE),
    ("深度完整度 check_depth.js", [NODE, os.path.join(HERE, "check_depth.js")], NODE),
    ("知识库完整性 check_kb.js", [NODE, os.path.join(HERE, "check_kb.js")], NODE),
    ("学科渲染冒烟 smoke_subjects.py", [PY, os.path.join(HERE, "smoke_subjects.py")], PY),
    ("页面执行冒烟 smoke_pages.py", [PY, os.path.join(HERE, "smoke_pages.py")], PY),
    ("浏览器验收 browser_test.js", [NODE, os.path.join(HERE, "browser_test.js")], NODE),
    ("跨平台 UI 验收 check_platform.js", [NODE, os.path.join(HERE, "check_platform.js")], NODE),
]

results = []
for label, cmd, _ in STEPS:
    print("\n" + "=" * 62)
    print("▶ " + label)
    print("=" * 62)
    p = subprocess.run(cmd, cwd=KB)
    results.append((label, p.returncode))

print("\n" + "#" * 62)
print("# 汇总")
print("#" * 62)
bad = 0
skipped = 0
for label, rc in results:
    if rc == 2 and "browser" in label:
        state = "跳过（本机无 Chrome/Edge）"
        skipped += 1
    elif rc == 0:
        state = "通过"
    else:
        state = "失败(rc=%d)" % rc
        bad += 1
    print("  %-34s %s" % (label, state))
n = len(results) - skipped
print("\n总计：%d/%d 通过%s" % (n - bad, n, ("，%d 项跳过" % skipped) if skipped else ""))
sys.exit(0 if bad == 0 else 1)
