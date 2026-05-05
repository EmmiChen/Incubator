import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-section">
            <h4>购物指南</h4>
            <ul>
              <li><a href="#">购物流程</a></li>
              <li><a href="#">会员介绍</a></li>
              <li><a href="#">生活旅行</a></li>
              <li><a href="#">常见问题</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>配送方式</h4>
            <ul>
              <li><a href="#">上门自提</a></li>
              <li><a href="#">配送说明</a></li>
              <li><a href="#">配送费用</a></li>
              <li><a href="#">时效说明</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>支付方式</h4>
            <ul>
              <li><a href="#">货到付款</a></li>
              <li><a href="#">在线支付</a></li>
              <li><a href="#">分期付款</a></li>
              <li><a href="#">红包</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>售后服务</h4>
            <ul>
              <li><a href="#">价格保护</a></li>
              <li><a href="#">退款说明</a></li>
              <li><a href="#">退换货</a></li>
              <li><a href="#">取消订单</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>关于我们</h4>
            <ul>
              <li><a href="#">联系我们</a></li>
              <li><a href="#">商家入驻</a></li>
              <li><a href="#">规则中心</a></li>
              <li><a href="#">隐私政策</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 精选商城 版权所有 | 京ICP备12345678号</p>
          <div className="footer-links">
            <a href="#">隐私政策</a>
            <span>|</span>
            <a href="#">使用条款</a>
            <span>|</span>
            <a href="#">联系我们</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
