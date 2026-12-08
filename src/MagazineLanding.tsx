import { useState } from 'react'
import MagazineShelf from './MagazineShelf'
import { FadeIn } from './MagazineMotion'
import { useCoverScroll } from './magazine-scroll'
import { features, magazineTitle, magazineUrl, photos } from './magazine-content'
import type { Photo } from './magazine-content'
import './MagazineLanding.css'

// 매거진의 이름표. 메인·상세 표지 위에서는 사진 위에 겹쳐 가운데에 놓인다.
export function MagazineMasthead({ overlay = false }: { overlay?: boolean }) {
  return <header className={`mag-masthead${overlay ? ' is-overlay' : ''}`}>
    <a href="#/magazine" aria-label="피치사이드 매거진 처음으로"><strong>PITCHSIDE</strong> MAGAZINE</a>
  </header>
}

export function MagazineCover({ photo, title, page = 'home' }: { photo: Photo; title: string; page?: 'home' | 'detail' }) {
  const [failed, setFailed] = useState(false)
  const cover = useCoverScroll(true)
  return <section ref={cover} className={`mag-cover is-${page}`} aria-label={`${title} 표지`}>
    <div className="mag-cover-image">{failed ? <div className="mag-cover-placeholder" role="img" aria-label="표지 사진 준비 중" /> : <img src={photo.src} alt={photo.alt} fetchPriority="high" onError={() => setFailed(true)} />}</div>
    <MagazineMasthead overlay />
    <h1 className="mag-cover-title">{title}</h1>
  </section>
}

function ShelfSection() {
  return <section className="mag-issue" id="mag-shelf" aria-labelledby="mag-issue-heading">
    <h2 className="mag-issue-heading" id="mag-issue-heading"><strong>PITCHSIDE</strong> MAGAZINE<span className="sr-only"> 이번 호 이야기</span></h2>
    <MagazineShelf items={features} href={magazineUrl} />
  </section>
}

function Contents() {
  return <section className="mag-contents" aria-labelledby="mag-contents-heading">
    <div className="mag-contents-inner">
      <h2 className="mag-contents-heading" id="mag-contents-heading">Contents</h2>
      <ol className="mag-contents-list">
        {features.map((feature, index) => <li key={feature.id}>
          <FadeIn delay={index * .06} y={16}>
            <a className="mag-contents-link" href={magazineUrl(feature.id)}>
              <span className="mag-contents-no" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="mag-contents-title">{feature.title}</span>
              <span className="mag-contents-sub">{feature.subtitle}</span>
            </a>
          </FadeIn>
        </li>)}
      </ol>
    </div>
  </section>
}

export default function MagazineLanding() {
  return <div className="mag-landing">
    <MagazineCover photo={photos.cover} title={magazineTitle} />
    <ShelfSection />
    <Contents />
  </div>
}
