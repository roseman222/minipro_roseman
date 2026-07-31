Page({
  data: {

  },
  onLoad() {
    console.log('学页面加载')
  },

  // 点击九宫格项
  onTapItem(e) {
    const name = e.currentTarget.dataset.name
    wx.showToast({
      title: `点击了${name}`,
      icon: 'none'
    })
    console.log('点击了:', name)
  }
})
