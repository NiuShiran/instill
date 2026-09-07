name: Feature Request
description: 提出新功能或改进建议
labels: ["enhancement"]
body:
  - type: textarea
    id: problem
    attributes:
      label: 要解决的问题
      description: 该功能解决什么问题（Is your feature request related to a problem?）
    validations:
      required: true
  - type: textarea
    id: solution
    attributes:
      label: 期望的方案
      description: 想要的效果与实现思路
    validations:
      required: true
  - type: textarea
    id: alternatives
    attributes:
      label: 备选方案
      description: 已考虑过的其他做法
  - type: dropdown
    id: milestone
    attributes:
      label: 建议归属里程碑
      options:
        - M0 · 地基（类型与数据）
        - M1 · 星图（相机/LOD/渲染）
        - M2 · 卡片（星卡/边卡/操作）
        - M3 · 页签（复习/结构洞/笔记）
        - M4 · 收口（录入/搜索/打包）
        - 不确定
    validations:
      required: true
