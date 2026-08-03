Page({
  data: {
  },
  onLoad() {
    console.log('学页面加载')
  },
  // 点击九宫格项
  onTapItem(e) {
    const name = e.currentTarget.dataset.name
    console.log('点击了:', name)
    // 跳转到内容页，传入主题参数
    wx.navigateTo({
      url: `/pages/content_learn/content?topic=${encodeURIComponent(name)}`
    })
  }
})