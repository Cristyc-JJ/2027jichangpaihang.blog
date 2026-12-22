import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import HomePage from './components/HomePage.vue'
import RankingBoard from './components/RankingBoard.vue'
import BrandDetailPage from './components/BrandDetailPage.vue'
import BrandRankCard from './components/BrandRankCard.vue'
import HexRadarChart from './components/HexRadarChart.vue'
import SponsorSpotlight from './components/SponsorSpotlight.vue'
import ClientsDirectory from './components/ClientsDirectory.vue'
import AiToolsDirectory from './components/AiToolsDirectory.vue'
import FaqCenter from './components/FaqCenter.vue'
import SiteFooter from './components/SiteFooter.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import TierBadge from './components/TierBadge.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-top': () => h(ReadingProgress),
      'layout-bottom': () => h(SiteFooter)
    })
  },
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('RankingBoard', RankingBoard)
    app.component('BrandDetailPage', BrandDetailPage)
    app.component('BrandRankCard', BrandRankCard)
    app.component('HexRadarChart', HexRadarChart)
    app.component('SponsorSpotlight', SponsorSpotlight)
    app.component('ClientsDirectory', ClientsDirectory)
    app.component('AiToolsDirectory', AiToolsDirectory)
    app.component('FaqCenter', FaqCenter)
    app.component('TierBadge', TierBadge)
  }
}
