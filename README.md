<div align="center">

# SignalLab

Windows 信号链仿真实验室 · 模拟信号处理、射频调制与通信实验

[**下载 Windows x64 · v0.5.1**](https://github.com/scott5204/SignalLab/releases/download/v0.5.1/SignalLab-0.5.1-Windows-x64.zip)　 ·　 [在线演示](https://scott5204.github.io/SignalLab/)　 ·　 [图解教程](https://scott5204.github.io/SignalLab/guide.html)　 ·　 [版本记录](https://github.com/scott5204/SignalLab/releases)

[![四路调幅收发信号链，点击查看接线图解](assets/board.png)](https://scott5204.github.io/SignalLab/guide.html#canvas)

</div>

## 跑一次四路调幅收发

1. 解压 Windows 运行包，打开 `app/SignalLab.exe`。
2. 从「示例」选择「四路调幅收发 · 性能测试」，点击「运行」。
3. 双击 **M17**，找到 512、896、1280、1664 kHz 四个载波。把中心频率调到 512 kHz，跨度设为 100 kHz，查看第一路边带。
4. 双击 **M34** 看任意波形和多音信号的解调结果，打开 **M35** 对比脉冲和 PRBS 7 码型。

| [示波器](https://scott5204.github.io/SignalLab/guide.html#scope) | [频谱仪](https://scott5204.github.io/SignalLab/guide.html#spectrum) | [波特图仪](https://scott5204.github.io/SignalLab/guide.html#bode) |
| :---: | :---: | :---: |
| [![示波器全景与细节](assets/depth.png)](https://scott5204.github.io/SignalLab/guide.html#scope) | [![四路载波频谱](assets/rf.png)](https://scott5204.github.io/SignalLab/guide.html#spectrum) | [![幅频与相频曲线](assets/bode.png)](https://scott5204.github.io/SignalLab/guide.html#bode) |
| 触发、存储深度、自动测量 | 频率范围、RBW、峰值标记 | 增益、相位、群延迟 |

## 自己搭一条信号链

从 [双通道放大实验](https://scott5204.github.io/SignalLab/guide.html#start) 开始。将同一个正弦波直接接到 CH 1，再经 6 dB 放大器接到 CH 2，比较两路峰峰值。

| 模块 | 可做的实验 |
| --- | --- |
| [信号源](https://scott5204.github.io/SignalLab/guide.html#sources) | 手绘 AWG 波形、导入 CSV、生成多音、扫频与码型 |
| [模拟处理](https://scott5204.github.io/SignalLab/guide.html#analog) | 观察放大器饱和、转换速率限制和互调失真 |
| [Math 运算](https://scott5204.github.io/SignalLab/guide.html#math) | 两路信号加减乘除、整流、平方、对数 |
| [滤波器](https://scott5204.github.io/SignalLab/guide.html#filters) | 比较巴特沃斯和切比雪夫 I 型的通带与滚降 |
| [调制与混频](https://scott5204.github.io/SignalLab/guide.html#mod) | 查看和频、差频，对比 AM、FM、PM、单边带和双边带 |

[常见问题](https://scott5204.github.io/SignalLab/guide.html#faq) · [反馈问题](https://github.com/scott5204/SignalLab/issues) · [下载历史版本](https://github.com/scott5204/SignalLab/releases)

本仓库存放网站和教程。桌面应用通过 Releases 分发，源码未公开。
