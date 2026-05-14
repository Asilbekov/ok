import { CartIndicator } from '@/components/CartIndicator'
import { DesignFrame } from '@/components/DesignFrame'

export default function HomePage() {
  return (
    <DesignFrame
      src="/designs/home.svg"
      width={1920}
      height={3336}
      alt="Главная страница Siluet"
      status="SVG-макет главной страницы перенесён 1-в-1. Навигационные области кликабельны."
      hotspots={[
        { href: '/catalog', label: 'Перейти ко всем товарам', left: 7.2, top: 3.5, width: 9.2, height: 1.5 },
        { href: '/catalog', label: 'Смотреть каталог', left: 41.8, top: 20.2, width: 16.5, height: 3.0 },
        { href: '/product', label: 'Открыть карточку товара', left: 25.2, top: 48.2, width: 16.0, height: 12.6 },
        { href: '/checkout', label: 'Оформить заказ', left: 76.0, top: 3.5, width: 9.2, height: 1.5 }
      ]}
    >
      <CartIndicator />
    </DesignFrame>
  )
}
