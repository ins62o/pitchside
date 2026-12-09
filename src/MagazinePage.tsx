import { useEffect, useMemo, useState } from 'react'
import type { RefObject } from 'react'
import MagazineLanding, { MagazineCover, MagazineMasthead } from './MagazineLanding'
import { features, magazineUrl, photos } from './magazine-content'
import type { Photo } from './magazine-content'
import type { ReaderArticle } from './reader-data'
import { parseMagazineText } from './magazine-text'
import QuoteShare from './QuoteShare'
import './MagazinePage.css'

function MagazinePhoto({ photo, eager = false }: { photo: Photo; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className="mag-photo">{failed ? <span className="mag-photo-placeholder" role="img" aria-label="사진 준비 중" /> : <img src={photo.src} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} />}</div>
}

function MagazineFooter() {
  return <footer className="mag-footer"><a href="#/magazine" className="mag-footer-brand"><strong>PITCHSIDE</strong> MAGAZINE</a><div><a className="mag-footer-link" href="#/">Articles <span aria-hidden="true">↗</span></a><small>© 2026 Pitchside</small></div></footer>
}

function MagazineText({ text }: { text: string }) {
  return <>{parseMagazineText(text).map((part, index) => part.style === 'bold' ? <strong key={index}>{part.text}</strong> : part.style === 'underline' ? <u key={index}>{part.text}</u> : part.text)}</>
}

const plain = (text: string) => parseMagazineText(text).map(part => part.text).join('')

// 본문 사이에 들어가는 사진의 크기. 본문 열에 맞추지 않고 화면 전체를 덮거나 가장자리까지 넓힌다.
const bodyFigures = ['full', 'band', 'bleed-left'] as const

function MagazineDetail({ article }: { article: ReaderArticle }) {
  const feature = features.find(item => item.id === article.id)
  const cover = feature?.photo ?? photos.cover
  const wide = feature?.wide ?? photos.stadium
  const gallery = feature?.gallery ?? [photos.objects, photos.fans, photos.stadium]
  const title = feature?.title ?? article.title
  const next = features.find(item => item.id !== article.id)!
  const quote = article.body.find(section => section.quote)?.quote
  const caption = article.image?.caption
  // 문장 카드는 화면의 글자가 아니라 이 원고 데이터와 맞춰 본 문장만 만든다.
  const source = useMemo(() => ({
    title, author: article.author, date: article.date, quote: quote?.text ?? article.summary,
    passages: [article.summary, caption ?? '', ...article.body.flatMap(section => [section.heading ?? '', ...section.paragraphs.map(plain), section.quote?.text ?? '', section.quote?.speaker ?? ''])].filter(Boolean),
  }), [title, article, quote, caption])

  return <article className="mag-detail">
    <MagazineCover photo={cover} title={title} page="detail" />
    <header className="mag-detail-heading">
      <p className="mag-detail-label">{feature?.label ?? article.kind}</p>
      {feature && <p className="mag-detail-sub">{feature.subtitle}</p>}
      <p className="mag-detail-byline">{article.author} 기자 <span aria-hidden="true">·</span> {article.date.replaceAll('-', '.')}</p>
    </header>
    <QuoteShare source={source}>
      <p className="mag-detail-intro">{article.summary}</p>
      <figure className="mag-figure is-band"><MagazinePhoto photo={wide} />{caption && <figcaption>{caption}</figcaption>}</figure>
      <div className="mag-body">{article.body.map((section, index) => <div className="mag-body-part" key={index}>
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}><MagazineText text={index === 0 && paragraphIndex === 0 ? `**${paragraph}**` : paragraph} /></p>)}
          {section.quote && <blockquote><p><u>{section.quote.text}</u></p><cite>{section.quote.speaker}</cite></blockquote>}
        </section>
        {index < bodyFigures.length && index < article.body.length - 1 && <figure className={`mag-figure is-${bodyFigures[index]}`}><MagazinePhoto photo={gallery[index % gallery.length]} /></figure>}
      </div>)}</div>
    </QuoteShare>
    <div className="mag-detail-end"><p>{article.author} 기자</p><a className="mag-text-link" href="#/magazine">다른 이야기 펼쳐보기</a></div>
    <aside className="mag-next-story"><p>Next story</p><a href={magazineUrl(next.id)}><span>{next.title}</span><span aria-hidden="true">↗</span></a></aside>
  </article>
}

function MagazineAbout() {
  return <article className="mag-about"><header><p>About Pitchside</p><h1>축구를 좋아하는<br />우리의 삶을 기록합니다</h1></header><MagazinePhoto photo={photos.fans} eager /><div className="mag-about-body"><p>승패만으로는 다 담을 수 없는 축구가 있습니다. 첫 유니폼을 입던 날, 원정 버스에서 만난 사람, 목이 쉬도록 부른 응원가.</p><p>피치사이드 팬 매거진은 경기장 곁에서 만나는 사람들의 이야기를 모은 지면입니다. 축구를 좋아하는 우리의 시선으로 그라운드 바깥의 시간을 바라봅니다.</p><h2>경기장 가까이, 사람들 곁에서</h2><p>멀리서 평가하기보다 곁에서 바라봅니다. 응원하는 팀이 달라도 같은 토요일을 보내는 사람들의 이야기를 나란히 놓습니다.</p><a className="mag-text-link" href="#/magazine">이번 호 읽으러 가기</a></div></article>
}

export default function MagazinePage({ page, article, mainRef }: { page: 'home' | 'about' | 'detail'; article?: ReaderArticle; mainRef: RefObject<HTMLElement | null> }) {
  const landing = page === 'home'
  const light = page !== 'home'
  // 메인은 검정, 상세와 소개는 흰 지면으로 고정하고 기사 사이트의 저장된 테마는 유지한다.
  useEffect(() => {
    const root = document.documentElement
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    const previous = meta?.content
    root.classList.add('magazine-root')
    root.classList.toggle('magazine-light', light)
    meta?.setAttribute('content', light ? '#FFFFFF' : '#000000')
    return () => {
      root.classList.remove('magazine-root', 'magazine-light')
      if (meta && previous) meta.content = previous
    }
  }, [light])
  return <div className={`magazine${landing ? ' is-landing' : ' is-light'}`}>
    <a className="skip-link" href="#magazine-content" onClick={event => { event.preventDefault(); mainRef.current?.focus() }}>본문으로 바로가기</a>
    {page === 'about' && <MagazineMasthead />}
    <main id="magazine-content" ref={mainRef} tabIndex={-1}>{landing ? <MagazineLanding /> : page === 'about' ? <MagazineAbout /> : article ? <MagazineDetail article={article} /> : <section className="mag-missing"><h1>이야기를 찾을 수 없습니다</h1><a className="mag-text-link" href="#/magazine">매거진으로 돌아가기</a></section>}</main>
    <MagazineFooter />
  </div>
}
