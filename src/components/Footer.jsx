import { useLanguage } from '../hooks/useAppContext'
import './Footer.scss'

function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="footer">
      <p>{t('footer.text')}</p>
    </footer>
  )
}

export default Footer
