# hmosworld.github.io

## HMOS Gesture Demo

本项目为GitHub Pages搭建的线上域名服务，基于`App Linking`技术为鸿蒙代码工坊客户端多个示例实现链接跳转，进一步的信息可参考[APP LINKING](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/app-linking-startupapp)。

### 隔空投送 gesture

展示了实现的鸿蒙风格「一抓一放」手势交互效果，可直观参考集成于鸿蒙代码工坊客户端的sample[抓一抓](https://gitcode.com/HarmonyOS_Samples/GesturesShare)
### 碰一碰分享 knockshare

展示了通过碰一碰实现应用内页面分享的示例，包括社交帖子卡片和短视频卡片两类场景，可参考集成于鸿蒙代码工坊客户端的sample[碰一碰分享](https://gitcode.com/HarmonyOS_Samples/knock-share)

## 项目结构

``` bash
hmos-world.github.io/
├── README.md               # 项目说明文档
├── .well-known/            # 域名级应用关联配置
│   └── applinking.json
├── gesture/                # 隔空投送
│   ├── README.md
│   ├── index.html          # 演示页面入口
│   ├── index.css           # 页面样式文件
│   ├── index.js            # 手势交互逻辑
│   ├── .well-known/        # 应用关联配置目录
│   │   └── applinking.json # App Linking 配置文件
│   └── imgs/               # 静态图片资源
│       └── startIcon.png   # 演示启动图标
└── knockshare/             # 碰一碰分享
    ├── README.md
    ├── post/               # 社交帖子卡片
    ├── video/              # 短视频卡片
    └── assets/             # 样式、脚本、图标与示例图片
```

## 访问方式

1. 在线访问：
   - 隔空投送示例：https://hmos-world.github.io/gesture/
   - 碰一碰分享示例：
      - 社交帖子：https://hmos-world.github.io/knockshare/post?scene=post&id=sanjiangyuan
      - 短视频：https://hmos-world.github.io/knockshare/video?scene=video&id=coast

2. 本地运行：

```bash
# 克隆仓库
git clone https://github.com/HMOS-World/hmos-world.github.io.git
# 以隔空投送示例为例
# 进入 gesture 目录
cd hmos-world.github.io/gesture
# 直接打开 index.html 文件（推荐使用本地服务器，如 VS Code Live Server）
```
