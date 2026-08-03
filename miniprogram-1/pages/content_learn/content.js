// 主题配置数据
const TOPIC_CONFIG = {
  '生理': {
    title: '生理健康',
    subtitle: '了解身体机能，保持健康状态',
    icon: '生',
    items: [
      { icon: '心', title: '心血管系统', desc: '心脏与血液循环知识' },
      { icon: '肺', title: '呼吸系统', desc: '肺部功能与呼吸健康' },
      { icon: '胃', title: '消化系统', desc: '肠胃健康与营养吸收' },
      { icon: '脑', title: '神经系统', desc: '大脑与神经传导' }
    ]
  },
  '心理': {
    title: '心理健康',
    subtitle: '关注内心世界，保持情绪平衡',
    icon: '心',
    items: [
      { icon: '情', title: '情绪管理', desc: '认识与调节情绪' },
      { icon: '压', title: '压力应对', desc: '缓解压力的方法' },
      { icon: '人', title: '人际关系', desc: '建立良好社交关系' },
      { icon: '自', title: '自我认知', desc: '了解自己，接纳自己' }
    ]
  },
  '哲学': {
    title: '哲学思考',
    subtitle: '探索人生意义，思考存在价值',
    icon: '哲',
    items: [
      { icon: '存', title: '存在主义', desc: '探讨存在的意义' },
      { icon: '伦', title: '伦理学', desc: '道德与价值判断' },
      { icon: '逻', title: '逻辑学', desc: '理性思维与推理' },
      { icon: '美', title: '美学', desc: '美的本质与审美' }
    ]
  },
  '文学': {
    title: '文学艺术',
    subtitle: '品味文字之美，感受文学魅力',
    icon: '文',
    items: [
      { icon: '诗', title: '诗歌鉴赏', desc: '古今诗词赏析' },
      { icon: '散', title: '散文随笔', desc: '优美散文阅读' },
      { icon: '小', title: '小说故事', desc: '经典小说推荐' },
      { icon: '戏', title: '戏剧文学', desc: '戏剧作品欣赏' }
    ]
  },
  '编程': {
    title: '编程开发',
    subtitle: '掌握编程技能，创造数字世界',
    icon: '编',
    items: [
      { icon: '前', title: '前端开发', desc: 'HTML/CSS/JavaScript' },
      { icon: '后', title: '后端开发', desc: '服务器与数据库' },
      { icon: '算', title: '算法基础', desc: '数据结构与算法' },
      { icon: '项', title: '项目实战', desc: '实际项目练习' }
    ]
  },
  '外语': {
    title: '外语学习',
    subtitle: '掌握语言工具，拓展国际视野',
    icon: '外',
    items: [
      { icon: '英', title: '英语学习', desc: '听说读写全面提升' },
      { icon: '日', title: '日语入门', desc: '基础日语学习' },
      { icon: '韩', title: '韩语基础', desc: '韩语发音与词汇' },
      { icon: '法', title: '法语欣赏', desc: '法语文化与语言' }
    ]
  },
  '生活': {
    title: '生活技能',
    subtitle: '提升生活品质，享受美好日常',
    icon: '活',
    items: [
      { icon: '烹', title: '烹饪美食', desc: '家常菜谱与技巧' },
      { icon: '收', title: '收纳整理', desc: '空间整理方法' },
      { icon: '旅', title: '旅行攻略', desc: '出行规划与建议' },
      { icon: '手', title: '手工DIY', desc: '创意手工制作' }
    ]
  },
  '理财': {
    title: '理财规划',
    subtitle: '管理个人财务，实现财富增长',
    icon: '财',
    items: [
      { icon: '预', title: '预算管理', desc: '收支规划与控制' },
      { icon: '投', title: '投资理财', desc: '基金股票入门' },
      { icon: '保', title: '保险规划', desc: '风险保障配置' },
      { icon: '储', title: '储蓄计划', desc: '定期储蓄策略' }
    ]
  },
  '其他': {
    title: '其他内容',
    subtitle: '探索更多领域，丰富知识储备',
    icon: '其',
    items: [
      { icon: '营', title: '营销技巧', desc: '市场营销基础' },
      { icon: 'D', title: 'DIY创意', desc: '手工制作教程' },
      { icon: '音', title: '音乐欣赏', desc: '音乐理论与鉴赏' },
      { icon: '摄', title: '摄影技巧', desc: '摄影入门指南' }
    ]
  }
}

Page({
  data: {
    title: '',
    subtitle: '',
    contentList: []
  },

  onLoad(options) {
    // 测试
    console.log('接收到的参数:', options)
    // ✅ 关键：解码 URL 编码的参数
    const topic = decodeURIComponent(options.topic || '其他')
    console.log('解码后的 topic:', topic)

    const config = TOPIC_CONFIG[topic] || TOPIC_CONFIG['其他']
    this.setData({
      title: config.title,
      subtitle: config.subtitle,
      contentList: config.items
    })

    // 设置导航栏标题
    wx.setNavigationBarTitle({
      title: config.title
    })
  }
})
