import * as React from "react"
import { createPortal } from "react-dom"
import type { ComponentType } from "react"

// ═══════════════════════════════════════════════════════════════════════
// LUCI Studio — overrides do site (Framer)
//
// Tudo entra pelo withLioLogo, que monta os componentes abaixo conforme a
// página. Mapa do arquivo, na ordem em que aparece:
//
//  1. Base ............ LuciObserver (observa o DOM 1x por quadro), CSS global
//  2. Site todo ....... ImageDownscale, LinkedInFix, CaptionLabels, NoOrphans,
//                       OldPathRedirect, SilentSiteMedia, CleanVideoPresentation
//  3. Vídeos .......... lighterVideo (versões leves), ViewportVideos (só toca
//                       o que está na tela; no celular, no máximo 2 por vez)
//  4. Sobre / Contato . SobreTrail, ContactTitle, LCIForm, LCIBlock
//  5. Work ............ WorkSelection, CountUp, WorkTemplate, WorkFilters,
//                       WorkMediaGroup, NewWorkBatch
//  6. Playground ...... PlaygroundExtra, PlaygroundCuration, PlaygroundLightbox,
//                       PortfolioStopMotion
//  7. Home ............ HomeInfoToggle, HomeGalleryControls, HomeHoverGalleries,
//                       HomeSpacingSync, HomeMetaProject, HomeEuBrasilProject, HomeKrisnaProject,
//                       HomeBormamProject, HomeBvlgariReplacement,
//                       HomeExtraMedia, HomeBazaarMedia, UnniStickerMotion
//
// Para publicar: cole este arquivo no Framer (LioOverrides), salve e
// clique em Publish → Update.
// ═══════════════════════════════════════════════════════════════════════

// Textos do LUCI Studio aplicados por override (template Nolan Barret)

// Observadores do DOM agrupados: no máximo uma execução por quadro,
// para o site não travar enquanto carrega.
class LuciObserver {
    private mo: MutationObserver
    private frame = 0
    constructor(cb: () => void) {
        this.mo = new MutationObserver(() => {
            if (this.frame) return
            this.frame = window.requestAnimationFrame(() => {
                this.frame = 0
                cb()
            })
        })
    }
    observe(target: Node, options?: MutationObserverInit) {
        this.mo.observe(target, options)
    }
    disconnect() {
        if (this.frame) window.cancelAnimationFrame(this.frame)
        this.frame = 0
        this.mo.disconnect()
    }
}

const withText =
    (text: string) =>
    (Component): ComponentType =>
    (props: any) => <Component {...props} text={text} />

export const withSobre = withText("Sobre")
export const withArquivo = withText("Arquivo")
export const withContato = withText("Contato")

export const withIntro = withText(
    "LUCI Studio faz design gráfico e interativo na interseção entre tecnologia e cultura."
)

// Revisão de texto: repetições e frases truncadas nos textos que vêm do CMS
const TEXT_FIXES: [string, string][] = [
    [
        "texturas e bolsas desenhadas à mão e desenhos esquemáticos das peças, que mostram",
        "ilustrações à mão de texturas e bolsas e desenhos esquemáticos das peças, que mostram",
    ],
    [
        "comunicam lançamentos e valores da marca de forma coesa nos canais digitais",
        "comunicam lançamentos e valores com coesão nos canais digitais",
    ],
    [
        "para os mercados de saúde, bem-estar e estética, no Brasil e no exterior.",
        "para os mercados de saúde, bem-estar e estética.",
    ],
]
const fixText = (s: string) =>
    TEXT_FIXES.reduce((acc, [a, b]) => (acc.includes(a) ? acc.split(a).join(b) : acc), s)

// Ajustes gerais: celular, legendas e contraste
const SITE_FIX_CSS = `
/* imagens removidas a pedido */
[data-luci-home-card]:has(img[src*="cj0Kt1sC0Y3rbLyUEFiFi2nSa2c"]),[data-luci-pg-card]:has(img[src*="cj0Kt1sC0Y3rbLyUEFiFi2nSa2c"]),.luci-template-card:has(img[src*="cj0Kt1sC0Y3rbLyUEFiFi2nSa2c"]){display:none!important}
/* playground: ao passar o mouse, os outros projetos escurecem */
@media (hover:hover) and (pointer:fine){[data-luci-pg-card]{transition:opacity .45s cubic-bezier(.16,1,.3,1)}[data-luci-pg-gallery]:has([data-luci-pg-card]:hover) [data-luci-pg-card]:not(:hover){opacity:.28}}
/* home: sem legendas embaixo das imagens dos projetos */
[data-luci-home-card]>p,[data-luci-home-card] p{display:none!important}
[data-luci-home-card] [class*="framer-"]:has(> p.framer-text){display:none!important}
/* playground: sem a imagem antiga atrás dos vídeos; o vídeo preenche o card */
[data-luci-pg-card]:has(video) img{visibility:hidden!important}
[data-luci-pg-card] video{object-fit:cover!important;background:#000}
/* nunca mostrar os controles de vídeo do navegador (iPhone) */
video::-webkit-media-controls,video::-webkit-media-controls-panel,video::-webkit-media-controls-start-playback-button,video::-webkit-media-controls-overlay-play-button,video::-webkit-media-controls-enclosure{display:none!important;-webkit-appearance:none!important;opacity:0!important}
/* celular: título sem animação letra a letra e sem camadas extras */
@media(max-width:809px){h1 span,h1 span *{opacity:1!important;transform:none!important;will-change:auto!important}[data-luci-home-gallery]{overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}[data-luci-home-card]{contain:layout paint}}
/* padrão tipográfico: Switzer 500 (16px texto, 24px títulos) e Fragment Mono para legendas */
@media(min-width:810px){.framer-styles-preset-pii5ps{font-size:16px!important;letter-spacing:-.01em!important}}
.framer-styles-preset-pii5ps{font-weight:500!important}
.luci-template-controls button,.luci-template-controls a{font:inherit!important;letter-spacing:inherit!important}
/* entrada imediata: sem atraso nem deslize ao abrir as páginas */
[data-framer-appear-id]{opacity:1!important;transform:none!important}
/* sem camadas extras de animação: menos memória de vídeo no celular */
[data-framer-appear-id],[data-luci-home-card],[data-luci-home-card] *,[data-framer-name^="Project Item"],[data-framer-name^="Project Item"] *{will-change:auto!important}
h1,h2,h3,h4,h5,h6,p,li,figcaption,.lci-q,.lci-sub{text-wrap:pretty}
h1,h2,h3{text-wrap:balance}
[data-luci-home-clone],[data-luci-home-clone] [data-framer-appear-id]{opacity:1!important;transform:none!important}
[data-luci-home-gallery][data-luci-columns="5"] [data-luci-home-card] p{font-size:8px!important;line-height:1.25!important;margin-top:7px!important}
[data-luci-home-gallery][data-luci-columns="5"] [data-luci-home-card] p[data-luci-label]::after{font-size:8px!important;line-height:1.25!important}
[data-luci-home-gallery][data-luci-columns="2"] [data-luci-home-card] p{font-size:12px!important}
[data-luci-home-gallery][data-luci-columns="2"] [data-luci-home-card] p[data-luci-label]::after{font-size:12px!important}
[data-luci-gallery-title]{position:relative!important;padding-right:125px!important;box-sizing:border-box!important}
[data-luci-home-card] p,[data-luci-pg-card] p{overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;max-width:100%}
.luci-template-caption span{color:#6f6f6f}
.luci-template-controls button[aria-pressed="true"]{color:#8a8a8a!important}
[data-framer-name="Right Column"] [data-framer-name="Link Wrapper"]:has(+div>a[href$="/imprint"])>[data-framer-component-type="RichTextContainer"],[data-framer-name="Right Column"] [data-framer-name="Link Wrapper"]:has(+div>a[href$="/creditos"])>[data-framer-component-type="RichTextContainer"]{display:none!important}
@media(max-width:809px){
[data-luci-gallery-buttons]{display:none!important}
[data-luci-gallery-title]{padding-right:0!important}
.luci-template-controls{grid-template-columns:1fr!important;gap:22px!important}
.luci-template-control{grid-template-columns:100px 1fr!important}
.luci-template-caption{display:grid!important;grid-template-columns:minmax(0,1fr);gap:2px}
.luci-template-caption .luci-template-details{margin-left:0!important;justify-self:start}
.luci-template-dot{display:none}
[data-framer-name="Project Container"]{padding-bottom:48px!important}
}
.luci-template-dot{font-style:normal}
`

const LOGO_CSS = `
.lio-logo,.lio-logo p,.lio-logo span{white-space:nowrap!important}
.lio-logo p,.lio-logo h1,.lio-logo h2,.lio-logo h3,.lio-logo h4,.lio-logo h5,.lio-logo h6{font-size:20px!important;line-height:1!important;letter-spacing:-0.06em!important;font-weight:500!important}
.lio-logo p::after{content:"®";display:inline-block;font-size:0.36em;letter-spacing:0;line-height:1;vertical-align:top;margin-left:0.12em;margin-top:0.05em}
`

const DOTS_CSS = `
.lci-dots{position:fixed;top:7px;left:var(--g,15px);right:var(--g,15px);height:4px;display:flex;justify-content:space-between;pointer-events:none;z-index:9;mix-blend-mode:difference}
.lci-dots i{width:4px;height:4px;border-radius:50%;background:#fff;display:block}
.lci-dots i.d{display:block}
@media (max-width:809px){.lci-dots i.d{display:none}}
`

// Logo "LUCI Studio®" numa linha no lugar do nome do template (mantém a cor de cada variante)
export function withLioLogo(Component): ComponentType {
    return (props: any) => {
        const route = usePortfolioRoute()
        return (
            <React.Fragment key={route}>
                <style>{LOGO_CSS}</style>
                <style>{SITE_FIX_CSS}</style>
                <PortfolioStopMotion />
                <PortfolioCuration />
                <HomeHoverGalleries />
                <HomeGalleryControls />
                <HomeInfoToggle />
                <NewPortfolioMedia />
                <HomeBazaarMedia />
                <HomeExtraMedia
                    owner="Orbis"
                    match={["ORB_02.JPG", "ORB_04.JPG"]}
                    items={HOME_ORBIS_NEW}
                />
                <HomeExtraMedia
                    owner="Buddemeyer"
                    match={["Vision — Filme de produto"]}
                    items={HOME_BUDDEMEYER_NEW}
                />
                <HomeExtraMedia
                    owner="Unni"
                    match={["Unni — Collective Force"]}
                    items={HOME_UNNI_NEW}
                />
                <HomeMetaProject />
                <HomeBormamProject />
                <HomeEuBrasilProject />
                <HomeKrisnaProject />
                <HomeSpringsProject />
                <HomeSpacingSync />
                <LinkedInFix />
                <ContactTitle />
                <HomeBvlgariReplacement />
                <CleanVideoPresentation />
                <SilentSiteMedia />
                <style>{`[data-framer-name="Right Column"] div:has(>a[href$="/imprint"]),[data-framer-name="Right Column"] div:has(>a[href$="/creditos"]),[data-framer-name="Right Column"] [data-framer-component-type="RichTextContainer"]:has(+div>a[href$="/imprint"]),[data-framer-name="Right Column"] [data-framer-component-type="RichTextContainer"]:has(+div>a[href$="/creditos"]){display:none!important}`}</style>
                <PlaygroundLightbox />
                <PlaygroundIntro />
                <BritneyRemakeVideo />
                <PlaygroundCuration />
                <CaptionLabels />
                <ViewportVideos />
                <OldPathRedirect />
                <PlaygroundExtra />
                <SobreTrail />
                <ImageDownscale />
                <NoOrphans />
                <Component
                    {...props}
                    text="LUCI Studio"
                    className={(props.className || "") + " lio-logo"}
                    aria-label="LUCI Studio"
                />
            </React.Fragment>
        )
    }
}

// Sobre: o rastro de imagens do mouse (template) passa a mostrar os projetos
const SOBRE_TRAIL = [
    "bazaar", "bvlgari", "havaianas", "esmebras", "unni",
    "buddemeyer", "orbis", "index", "bravio", "spfw",
].map(
    (k) =>
        "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@72cc720153f2eb0cecf6675f79423a888a70178c/sobre/" +
        k +
        ".jpg"
)
function SobreTrail() {
    React.useEffect(() => {
        if (!/^\/sobre\/?$/.test(window.location.pathname)) return
        SOBRE_TRAIL.forEach((src) => {
            const im = new Image()
            im.src = src
        })
        const map = new Map<string, string>()
        const swap = (el: HTMLElement) => {
            const bg = el.style.backgroundImage
            if (!bg || bg.includes("jsdelivr")) return
            const m = bg.match(/url\(["']?([^"')]+)["']?\)/)
            if (!m) return
            const key = m[1].split("?")[0]
            if (!map.has(key))
                map.set(key, SOBRE_TRAIL[map.size % SOBRE_TRAIL.length])
            el.style.backgroundImage = 'url("' + map.get(key) + '")'
            el.style.backgroundSize = "cover"
            el.style.backgroundPosition = "center"
        }
        const scanAll = () =>
            document
                .querySelectorAll<HTMLElement>(
                    '[data-framer-name="Curson image trail"] [style*="background-image"], [data-framer-name="Curson image trail"][style*="background-image"]'
                )
                .forEach(swap)
        scanAll()
        // observador direto (sem agrupar) para a troca acontecer antes de pintar
        const mo = new MutationObserver((records) => {
            for (const r of records) {
                const t = r.target as HTMLElement
                if (!t.closest || !t.closest('[data-framer-name="Curson image trail"]')) {
                    if (r.type === "childList") {
                        r.addedNodes.forEach((n) => {
                            if (
                                n instanceof HTMLElement &&
                                (n.matches('[data-framer-name="Curson image trail"]') ||
                                    n.querySelector('[data-framer-name="Curson image trail"]'))
                            )
                                scanAll()
                        })
                    }
                    continue
                }
                if (r.type === "attributes") swap(t)
                else
                    r.addedNodes.forEach((n) => {
                        if (n instanceof HTMLElement) {
                            if (n.style && n.style.backgroundImage) swap(n)
                            n.querySelectorAll<HTMLElement>('[style*="background-image"]').forEach(swap)
                        }
                    })
            }
        })
        mo.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["style"],
        })
        return () => mo.disconnect()
    }, [])
    return null
}

// Imagens trocadas pelo código vinham em tamanho cheio (até 2160 px) para
// aparecer pequenas: pede ao Framer uma versão reduzida (menos memória no celular)
function ImageDownscale() {
    React.useEffect(() => {
        const fix = (img: HTMLImageElement) => {
            if (img.srcset) return
            const src = img.getAttribute("src") || ""
            if (
                !src.includes("framerusercontent.com/images/") ||
                src.includes("scale-down-to")
            )
                return
            const size = window.innerWidth <= 809 ? 1024 : 2048
            const next =
                src + (src.includes("?") ? "&" : "?") + "scale-down-to=" + size
            img.setAttribute("src", next)
        }
        const scan = () =>
            document
                .querySelectorAll<HTMLImageElement>(
                    'img[src*="framerusercontent.com/images/"]:not([srcset])'
                )
                .forEach(fix)
        scan()
        const mo = new MutationObserver((records) => {
            for (const r of records) {
                if (r.type === "attributes") {
                    if (r.target instanceof HTMLImageElement) fix(r.target)
                } else
                    r.addedNodes.forEach((n) => {
                        if (n instanceof HTMLImageElement) fix(n)
                        else if (n instanceof HTMLElement)
                            n.querySelectorAll("img").forEach(fix)
                    })
            }
        })
        mo.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["src"],
        })
        return () => mo.disconnect()
    }, [])
    return null
}

// LinkedIn: endereço correto em todos os links e textos do site
const LINKEDIN_URL = "https://www.linkedin.com/in/lucibelle-lemos-731935200/"
function LinkedInFix() {
    React.useEffect(() => {
        const fix = () => {
            document
                .querySelectorAll<HTMLAnchorElement>('a[href*="linkedin.com"]')
                .forEach((a) => {
                    if (a.getAttribute("href") !== LINKEDIN_URL) {
                        a.setAttribute("href", LINKEDIN_URL)
                        a.setAttribute("target", "_blank")
                        a.setAttribute("rel", "noopener")
                    }
                })
            // Instagram do estúdio em todos os links e textos
            document
                .querySelectorAll<HTMLAnchorElement>('a[href*="instagram.com"]')
                .forEach((a) => {
                    if (a.getAttribute("href") !== INSTAGRAM_URL) {
                        a.setAttribute("href", INSTAGRAM_URL)
                        a.setAttribute("target", "_blank")
                        a.setAttribute("rel", "noopener")
                    }
                })
            // frase removida a pedido
            document.querySelectorAll("p, h1, h2, h3, span").forEach((el) => {
                if (el.children.length) return
                const t = (el.textContent || "").trim()
                if (/^Projetos no Brasil e no exterior\.?$/i.test(t)) {
                    const box = el.closest('[data-framer-component-type="RichTextContainer"]') as HTMLElement | null
                    ;(box || (el as HTMLElement)).style.display = "none"
                }
                if (TEXT_FIXES.some(([a]) => t.includes(a)))
                    el.textContent = fixText(el.textContent || "")
                if (/@?luci\.lemos\b/.test(t) && !t.includes("@lucistudio"))
                    el.textContent = (el.textContent || "").replace(/@?luci\.lemos\b/g, "@LUCIstudio___")
            })
            // e-mail de contato do estúdio em todos os links e textos
            document
                .querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]')
                .forEach((a) => {
                    const h = a.getAttribute("href") || ""
                    if (!h.startsWith("mailto:" + EMAIL))
                        a.setAttribute(
                            "href",
                            h.replace(/^mailto:[^?]*/, "mailto:" + EMAIL)
                        )
                })
            document.querySelectorAll("p, span, a").forEach((el) => {
                if (el.children.length) return
                const t = el.textContent || ""
                if (t.includes("lucibellelemos@gmail.com"))
                    el.textContent = t.replace(/lucibellelemos@gmail\.com/g, EMAIL)
            })
            document.querySelectorAll("p").forEach((p) => {
                if (p.closest("a") || p.children.length) return
                const t = p.textContent || ""
                if (/^LinkedIn\s*—\s*\/lucibellelemos$/.test(t.trim())) {
                    const a = document.createElement("a")
                    a.href = LINKEDIN_URL
                    a.target = "_blank"
                    a.rel = "noopener"
                    a.textContent = "LinkedIn — /lucibelle-lemos"
                    a.style.color = "inherit"
                    a.style.textDecoration = "none"
                    p.textContent = ""
                    p.appendChild(a)
                }
            })
        }
        fix()
        const mo = new LuciObserver(fix)
        mo.observe(document.body, { childList: true, subtree: true })
        return () => mo.disconnect()
    }, [])
    return null
}

// Contato: título maior e em forma de pergunta
const CONTACT_TITLE = "Vamos conversar sobre o seu projeto?"
function ContactTitle() {
    React.useEffect(() => {
        if (!/^\/contato\/?$/.test(window.location.pathname)) return
        const fix = () => {
            const el = Array.from(
                document.querySelectorAll<HTMLElement>("h1,h2,h3,p")
            ).find((n) => {
                const t = (n.textContent || "").replace(/\s+/g, " ").trim()
                return (
                    t === "Vamos conversar sobre o seu projeto" ||
                    (t === CONTACT_TITLE && !n.hasAttribute("data-luci-contact-title"))
                )
            })
            if (!el) return
            el.textContent = CONTACT_TITLE
            el.setAttribute("data-luci-contact-title", "")
        }
        fix()
        const mo = new LuciObserver(fix)
        mo.observe(document.body, { childList: true, subtree: true })
        return () => mo.disconnect()
    }, [])
    return (
        <style>{`h1[data-luci-contact-title].framer-text,[data-luci-contact-title]{font:500 clamp(52px,8.2vw,148px)/.96 Switzer,Arial,sans-serif!important;letter-spacing:-.045em!important;max-width:12ch!important;text-wrap:balance;margin:0!important;color:#111!important}
[data-luci-contact-title] *{font:inherit!important;letter-spacing:inherit!important}
@media(max-width:809px){h1[data-luci-contact-title].framer-text,[data-luci-contact-title]{font-size:50px!important;max-width:none!important}}`}</style>
    )
}

// Legendas que ainda vinham com nome de arquivo: mostra um rótulo legível
// sem mudar o texto original (as curadorias continuam lendo o nome antigo).
const CAPTION_LABELS: Record<string, string> = {
    "LYS_01.JPG": "Clínica LYS — Identidade 01",
    "LYS_02.JPG": "Clínica LYS — Identidade 02",
    "LYS_03.JPG": "Clínica LYS — Identidade 03",
    "LYS_04.JPG": "Clínica LYS — Identidade 04",
    "LYS_05.JPG": "Clínica LYS — Identidade 05",
    "ORB_02.JPG": "Orbis — Identidade visual",
    "ORB_04.JPG": "Orbis — Identidade visual",
    "AXIS_03.JPG": "AXIS — Estudo 03",
    "AXIS_05.JPG": "AXIS — Estudo 05",
    "AXIS_06.MP4": "AXIS — Estudo 06",
    "TELA_IA.MP4": "Tela IA — Estudo",
    "STILLS_MONICA_DICREDDO.MP4": "Mônica Di Creddo — Stills",
}
const CAPTION_LABELS_CSS = `
p[data-luci-label]{font-size:0!important;line-height:0!important}
p[data-luci-label]::after{content:attr(data-luci-label);display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--luci-label-fs,10px);line-height:var(--luci-label-lh,1.2);color:var(--luci-label-color,currentColor)}
`
function CaptionLabels() {
    React.useEffect(() => {
        let frame = 0
        // tamanho do texto: o mesmo de uma legenda vizinha com o mesmo estilo
        const measure = (p: HTMLElement) => {
            const twin = Array.from(
                document.querySelectorAll<HTMLElement>("p:not([data-luci-label])")
            ).find(
                (o) =>
                    o.className === p.className &&
                    o.getBoundingClientRect().width > 0
            )
            const cs = getComputedStyle(twin || p)
            if (parseFloat(cs.fontSize) > 0) {
                p.style.setProperty("--luci-label-fs", cs.fontSize)
                p.style.setProperty("--luci-label-lh", cs.lineHeight)
                p.style.setProperty("--luci-label-color", cs.color)
            }
        }
        const apply = () => {
            frame = 0
            document.querySelectorAll<HTMLElement>("p").forEach((p) => {
                if (p.hasAttribute("data-luci-label")) return
                const label = CAPTION_LABELS[p.textContent?.trim() || ""]
                if (!label) return
                measure(p)
                p.style.setProperty("font-size", "0px", "important")
                p.style.setProperty("line-height", "0", "important")
                p.setAttribute("data-luci-label", label)
            })
            // imagens sem descrição: usa a legenda do card
            document
                .querySelectorAll<HTMLImageElement>(
                    "[data-luci-home-card] img:not([alt]),[data-luci-home-card] img[alt=''],[data-luci-pg-card] img:not([alt]),[data-luci-pg-card] img[alt='']"
                )
                .forEach((img) => {
                    const card = img.closest<HTMLElement>(
                        "[data-luci-home-card],[data-luci-pg-card]"
                    )
                    const p = card?.querySelector<HTMLElement>("p")
                    const text =
                        p?.getAttribute("data-luci-label") ||
                        p?.textContent?.trim()
                    if (text) img.alt = text
                })
        }
        const remeasure = () => {
            document
                .querySelectorAll<HTMLElement>("p[data-luci-label]")
                .forEach(measure)
        }
        apply()
        const observer = new LuciObserver(() => {
            if (!frame) frame = window.setTimeout(apply, 60)
        })
        observer.observe(document.body, { childList: true, subtree: true })
        let resize = 0
        const onResize = () => {
            window.clearTimeout(resize)
            resize = window.setTimeout(remeasure, 150)
        }
        window.addEventListener("resize", onResize)
        return () => {
            observer.disconnect()
            window.removeEventListener("resize", onResize)
            window.clearTimeout(resize)
            if (frame) window.clearTimeout(frame)
        }
    }, [])
    return <style>{CAPTION_LABELS_CSS}</style>
}

// Sem palavra sozinha na última linha: liga as duas últimas palavras dos
// títulos (funciona também quando o texto é animado letra por letra)
function NoOrphans() {
    React.useEffect(() => {
        const fix = () =>
            document
                .querySelectorAll<HTMLElement>(
                    "h1, h2, h3, .lci-q, .lci-sub, [data-framer-name=\"Info\"] p"
                )
                .forEach((el) => {
                    if (el.dataset.luciNoOrphan) return
                    // texto animado letra por letra: junta as duas últimas palavras
                    const words = Array.from(el.children).filter(
                        (c) => c.tagName === "SPAN"
                    ) as HTMLElement[]
                    if (
                        words.length >= 4 &&
                        words.every((w) => w.children.length > 0)
                    ) {
                        const a = words[words.length - 2]
                        const b = words[words.length - 1]
                        const between = a.nextSibling
                        const wrap = document.createElement("span")
                        wrap.style.whiteSpace = "nowrap"
                        wrap.style.display = "inline-block"
                        a.before(wrap)
                        wrap.append(a)
                        if (between && between !== b && between.nodeType === 3)
                            wrap.append(between)
                        wrap.append(b)
                        el.dataset.luciNoOrphan = "true"
                        return
                    }
                    const nodes: Text[] = []
                    const walker = document.createTreeWalker(
                        el,
                        NodeFilter.SHOW_TEXT
                    )
                    let node: Node | null
                    while ((node = walker.nextNode())) nodes.push(node as Text)
                    const count = (el.textContent || "").trim().split(/\s+/)
                    if (count.length < 4) return
                    let seenWord = false
                    for (let n = nodes.length - 1; n >= 0; n--) {
                        const data = nodes[n].data
                        for (let i = data.length - 1; i >= 0; i--) {
                            const ch = data[i]
                            if (ch === "\u00a0" && seenWord) return
                            if (/\s/.test(ch)) {
                                if (!seenWord) continue
                                nodes[n].data =
                                    data.slice(0, i) + "\u00a0" + data.slice(i + 1)
                                return
                            }
                            seenWord = true
                        }
                    }
                })
        fix()
        let timer = 0
        const mo = new LuciObserver(() => {
            if (!timer)
                timer = window.setTimeout(() => {
                    timer = 0
                    fix()
                }, 200)
        })
        mo.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
        })
        return () => {
            mo.disconnect()
            if (timer) window.clearTimeout(timer)
        }
    }, [])
    return null
}

// Playground: vídeos novos no começo da galeria (copiando o card nativo)
const PLAYGROUND_NEW = [
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/playground-boticario-painel.mp4",
        poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c8adc160ed52373b85c151c8ce720ce9bee9750e/playground/boticario-painel.jpg",
        caption: "O Boticário — Painel de partidas",
    },
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/playground-cabelos-ia.mp4",
        poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c8adc160ed52373b85c151c8ce720ce9bee9750e/playground/cabelos-ia.jpg",
        caption: "Retratos — Cabelos com IA",
    },
]
function PlaygroundExtra() {
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "/playground") return
        const add = () => {
            const gallery = document.querySelector<HTMLElement>(
                "[data-luci-pg-gallery]"
            )
            if (!gallery || gallery.querySelector("[data-luci-pg-extra]")) return
            const model = Array.from(
                gallery.querySelectorAll<HTMLElement>("[data-luci-pg-card]")
            ).find((c) => c.querySelector("video") && c.querySelector("p"))
            if (!model) return
            PLAYGROUND_NEW.slice()
                .reverse()
                .forEach((media) => {
                    const card = model.cloneNode(true) as HTMLElement
                    card.setAttribute("data-luci-pg-extra", "")
                    card.setAttribute("aria-label", "Ampliar " + media.caption)
                    card.querySelectorAll("[id]").forEach((n) =>
                        n.removeAttribute("id")
                    )
                    card.querySelectorAll("img").forEach((img) => {
                        img.removeAttribute("srcset")
                        img.src = media.poster
                        img.alt = media.caption
                    })
                    const video = card.querySelector("video")!
                    video.src = media.src
                    video.poster = media.poster
                    video.setAttribute("data-luci-autoplay", "")
                    video.removeAttribute("autoplay")
                    video.preload = "none"
                    video.muted = true
                    const caption = card.querySelector("p")!
                    caption.removeAttribute("data-luci-label")
                    caption.removeAttribute("style")
                    caption.textContent = media.caption
                    gallery.insertBefore(card, gallery.firstChild)
                })
        }
        add()
        const mo = new LuciObserver(add)
        mo.observe(document.body, { childList: true, subtree: true })
        return () => {
            mo.disconnect()
            document
                .querySelectorAll("[data-luci-pg-extra]")
                .forEach((n) => n.remove())
        }
    }, [])
    return (
        <style>{`[data-luci-pg-extra],[data-luci-pg-extra] [data-framer-appear-id]{opacity:1!important;transform:none!important}`}</style>
    )
}

// Endereços antigos (/Info, /contact, /imprint) levam para os novos
const OLD_PATHS: Record<string, string> = {
    "/info": "/sobre",
    "/contact": "/contato",
    "/imprint": "/creditos",
}
function OldPathRedirect() {
    React.useEffect(() => {
        const path = window.location.pathname.replace(/\/$/, "").toLowerCase()
        const target = OLD_PATHS[path]
        if (target)
            window.location.replace(
                target + window.location.search + window.location.hash
            )
    }, [])
    return null
}

// Vídeos só tocam (e baixam) quando aparecem na tela; pausam ao sair.
// ── Vídeos mais leves ────────────────────────────────────────────────
// Versões recomprimidas (H.264, sem áudio, início rápido), cerca de um terço
// menores e visualmente iguais. Ficam no ramo "media" do repositório,
// servidas pelo jsDelivr. Todo <video> que aponte para o original é trocado.
const MEDIA_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/"
const LIGHT_FRAMER_VIDEOS = new Set([
    "LGpU5YxcRLoZlyh4DQ7GpXicS4",
    "6RyO2mSr8frcIiXwNi4fuoocqQ",
    "9C0wwdZbhzL0MQ0395gYL41YU",
    "1OQWHp2NOYuxiZ7An1H1JcdZlc",
    "nQbQiLvZE2qJhU3xvBDpupSx4",
    "zdToxXCwk9FafZ81hbpEFM0QThU",
    "ygtKH1tmEFZp9e9ed4H2YeIhV74",
    "3SDurlcoUFU97JEAG9JBcfbEzVU",
    "6t3XxJr0S3NUHnrlMq3CGH5rOpM",
    "4RWUx50WoLHWPVh7TagQyKeSws",
    "a6ZUcCEJbM1fPcAQiseK4d8LxTY",
    "jx0anlyrrmNtDRXej3IzcD3PnkI",
    "WWPAZBve9BSWyHMj1pG28OL36P4",
])
const LIGHT_REPO_VIDEOS = /meustudio@[0-9a-f]{40}\/(playground\/cabelos-ia|playground\/boticario-painel|buddemeyer\/buddemeyer-vision|unni\/unni-adesivos-02|buddemeyer\/buddemeyer-filme)\.mp4/
function lighterVideo(url: string): string {
    const [base, hash] = url.split("#")
    let out = ""
    const framer = base.match(/framerusercontent\.com\/assets\/([A-Za-z0-9]+)\.mp4/)
    if (framer && LIGHT_FRAMER_VIDEOS.has(framer[1]))
        out = MEDIA_BASE + framer[1] + ".mp4"
    const repo = base.match(LIGHT_REPO_VIDEOS)
    if (repo) out = MEDIA_BASE + repo[1].replace("/", "-") + ".mp4"
    return out ? out + (hash ? "#" + hash : "") : url
}
function swapToLighterSource(v: HTMLVideoElement) {
    let changed = false
    const swap = (n: Element) => {
        const src = n.getAttribute("src")
        if (!src) return
        const next = lighterVideo(src)
        if (next !== src) {
            n.setAttribute("src", next)
            changed = true
        }
    }
    swap(v)
    const sources = v.querySelectorAll("source")
    sources.forEach(swap)
    if (changed && sources.length) v.load()
}

function ViewportVideos() {
    React.useEffect(() => {
        if (document.body.dataset.luciViewportOwner) return
        document.body.dataset.luciViewportOwner = "true"
        const wants = (v: HTMLVideoElement) =>
            v.hasAttribute("data-luci-autoplay") || v.autoplay
        if (!("IntersectionObserver" in window)) {
            const playAll = () =>
                document
                    .querySelectorAll<HTMLVideoElement>("video")
                    .forEach((v) => {
                        if (wants(v) && v.paused) v.play().catch(() => {})
                    })
            playAll()
            const timer = window.setInterval(playAll, 1000)
            return () => {
                window.clearInterval(timer)
                delete document.body.dataset.luciViewportOwner
            }
        }
        const seen = new WeakSet<HTMLVideoElement>()
        // vídeo só baixa quando chega perto da tela; fora dela, pausa
        // no celular, no máximo 2 vídeos tocando ao mesmo tempo (os mais visíveis)
        const mobile = window.innerWidth <= 809
        // celular fraco ou economia de dados: só 1 vídeo por vez
        const nav = navigator as any
        const weak =
            mobile &&
            (nav.connection?.saveData ||
                /(^|-)2g$/.test(nav.connection?.effectiveType || "") ||
                (nav.deviceMemory && nav.deviceMemory <= 3))
        const MAX_PLAYING = weak ? 1 : 2
        const ratios = new Map<HTMLVideoElement, number>()
        const manual = new Set<HTMLVideoElement>()
        // aba em segundo plano: pausa tudo (economiza bateria e CPU)
        const onHidden = () => {
            if (document.hidden)
                document
                    .querySelectorAll<HTMLVideoElement>("video")
                    .forEach((v) => {
                        if (!v.paused) v.pause()
                    })
            else if (mobile) enforce()
        }
        document.addEventListener("visibilitychange", onHidden)
        const enforce = () => {
            if (document.hidden) return
            const ranked = Array.from(ratios.entries())
                .filter(([v, r]) => r > 0.35 && wants(v) && v.isConnected)
                .sort((a, b) => b[1] - a[1])
                .map(([v]) => v)
            // projeto aberto em tela cheia (Playground): só ele toca
            const lb = document.querySelector<HTMLVideoElement>(
                "[data-luci-lightbox] video"
            )
            const allowed = new Set(lb ? [] : ranked.slice(0, MAX_PLAYING))
            if (lb && lb.paused) lb.play().catch(() => {})
            ratios.forEach((r, v) => {
                if (v === lb) return
                if (allowed.has(v)) {
                    if (v.preload === "none") v.preload = "metadata"
                    if (v.paused) v.play().catch(() => {})
                } else if (!v.paused) v.pause()
            })
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const v = entry.target as HTMLVideoElement
                    if (mobile) {
                        if (entry.isIntersecting) {
                            ratios.set(v, entry.intersectionRatio)
                            manual.delete(v)
                        } else if (!manual.has(v)) ratios.delete(v)
                        if (!entry.isIntersecting && !v.paused) v.pause()
                        return
                    }
                    if (entry.isIntersecting) {
                        if (v.preload === "none") v.preload = "metadata"
                        if (wants(v) && v.paused) v.play().catch(() => {})
                    } else if (!v.paused) {
                        v.pause()
                    }
                })
                if (mobile) enforce()
            },
            mobile
                ? { rootMargin: "0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
                : { rootMargin: "300px 300px" }
        )
        const scan = () => {
            document.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
                if (seen.has(v)) return
                seen.add(v)
                // sem controles nativos, sem tela cheia nem picture-in-picture (iPhone)
                swapToLighterSource(v)
                v.controls = false
                v.removeAttribute("controls")
                v.muted = true
                v.setAttribute("muted", "")
                v.setAttribute("playsinline", "")
                v.setAttribute("webkit-playsinline", "")
                v.setAttribute("disablepictureinpicture", "")
                v.setAttribute("disableremoteplayback", "")
                v.setAttribute("x-webkit-airplay", "deny")
                // autoplay nativo baixa todos os vídeos de uma vez: troca pelo nosso
                if (v.autoplay) {
                    v.setAttribute("data-luci-autoplay", "")
                    v.removeAttribute("autoplay")
                    v.autoplay = false
                }
                const r = v.getBoundingClientRect()
                const near =
                    r.bottom > -300 &&
                    r.top < window.innerHeight + 300 &&
                    r.right > -300 &&
                    r.left < window.innerWidth + 300
                if (!near) {
                    if (!v.paused) v.pause()
                    // só as cópias do loop ficam sem baixar nada; as originais
                    // leem o tamanho (metadata) para os cards ficarem iguais
                    if (v.closest("[data-luci-home-clone]")) v.preload = "none"
                    else if (v.preload === "auto" || v.preload === "")
                        v.preload = "metadata"
                }
                // sem capa: mostra o primeiro quadro (só antes de começar a baixar)
                const src = v.getAttribute("src")
                if (
                    src &&
                    !v.poster &&
                    v.readyState === 0 &&
                    v.networkState !== 2 &&
                    v.hasAttribute("data-luci-autoplay") &&
                    !src.includes("#t=")
                )
                    v.setAttribute("src", src + "#t=0.1")
                io.observe(v)
            })
            // links internos abrem na mesma aba
            document
                .querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')
                .forEach((a) => {
                    const href = a.getAttribute("href") || ""
                    if (href.startsWith("./") || href.startsWith("/"))
                        a.removeAttribute("target")
                })
        }
        scan()
        let timer = 0
        const mo = new LuciObserver(() => {
            if (!timer)
                timer = window.setTimeout(() => {
                    timer = 0
                    scan()
                }, 100)
        })
        mo.observe(document.body, { childList: true, subtree: true })
        // reforço: alguns vídeos ficam em caixas que o observador não enxerga;
        // quando a rolagem para, toca os que estão de fato na tela
        let settle = 0
        const check = () => {
            settle = 0
            if (mobile) {
                // vídeos que o observador não enxerga: mede a parte visível
                manual.forEach((v) => ratios.delete(v))
                manual.clear()
                document
                    .querySelectorAll<HTMLVideoElement>("video[data-luci-autoplay]")
                    .forEach((v) => {
                        if (ratios.has(v)) return
                        const r = v.getBoundingClientRect()
                        if (!r.width || !r.height) return
                        const w = Math.min(r.right, window.innerWidth) - Math.max(r.left, 0)
                        const h = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)
                        if (w > 0 && h > 0) {
                            ratios.set(v, (w * h) / (r.width * r.height))
                            manual.add(v)
                        }
                    })
                return enforce()
            }
            document
                .querySelectorAll<HTMLVideoElement>("video[data-luci-autoplay]")
                .forEach((v) => {
                    if (!v.paused) return
                    const r = v.getBoundingClientRect()
                    if (
                        r.width > 0 &&
                        r.bottom > 0 &&
                        r.top < window.innerHeight &&
                        r.right > 0 &&
                        r.left < window.innerWidth
                    ) {
                        if (v.preload === "none") v.preload = "metadata"
                        v.play().catch(() => {})
                    }
                })
        }
        const onScroll = () => {
            if (settle) window.clearTimeout(settle)
            settle = window.setTimeout(check, 250)
        }
        document.addEventListener("scroll", onScroll, {
            capture: true,
            passive: true,
        })
        const first = window.setTimeout(check, 1500)
        return () => {
            document.removeEventListener("visibilitychange", onHidden)
            document.removeEventListener("scroll", onScroll, true)
            if (settle) window.clearTimeout(settle)
            window.clearTimeout(first)
            io.disconnect()
            mo.disconnect()
            if (timer) window.clearTimeout(timer)
            delete document.body.dataset.luciViewportOwner
        }
    }, [])
    return null
}

function usePortfolioRoute() {
    const [route, setRoute] = React.useState("")
    React.useEffect(() => {
        const sync = () => setRoute(window.location.pathname.replace(/\/$/, ""))
        sync()
        const observer = new LuciObserver(sync)
        observer.observe(document.body, { childList: true, subtree: true })
        window.addEventListener("popstate", sync)
        const timer = window.setInterval(sync, 250)
        return () => {
            observer.disconnect()
            window.removeEventListener("popstate", sync)
            window.clearInterval(timer)
        }
    }, [])
    return route
}

// ---------- Bloco "Ferramentas / Parceiros / Tem um projeto em mente?" ----------

const LOGO_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/clientes/preto/"

// [nome, arquivo, altura em px] — alturas ajustadas para equilibrar o peso visual
const CLIENTS: [string, string, number][] = [
    ["Google", "google.png", 22],
    ["Harper’s Bazaar", "harpers.png", 24],
    ["BVLGARI", "bvlgari.png", 12],
    ["Havaianas", "havaianas.png", 20],
    ["Itaú", "itau.png", 28],
    ["Nubank", "nubank.png", 22],
    ["SPFW", "spfw.png", 18],
    ["Eudora", "eudora.png", 17],
    ["Buddemeyer", "buddemeyer.png", 20],
    ["Lupo", "lupo.png", 18],
]

const EMAIL = "oi@lucistudio.com.br"
const INSTAGRAM_URL = "https://www.instagram.com/lucistudio___/"

const BLOCK_CSS = `
.lci-b{width:100%;box-sizing:border-box;padding:24px 0 96px;font-family:"Switzer","Switzer Placeholder",sans-serif;font-size:16px;font-weight:500;letter-spacing:-.01em;line-height:1.2;color:var(--fg);background:var(--bg)}
.lci-b *{box-sizing:border-box}
.lci-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);align-items:center;column-gap:20px;margin:0 var(--pad);padding:14px 0;border-top:1px solid var(--line)}
.lci-row{border-bottom:1px solid var(--line)}
.lci-lab{font-family:"Fragment Mono",monospace;font-size:10px;font-weight:400;letter-spacing:0;line-height:1;text-transform:uppercase;color:var(--fg)}
.lci-mq{position:relative;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.lci-track{display:flex;align-items:center;width:max-content;animation:lci-x var(--dur) linear infinite}
.lci-track.rev{animation-direction:reverse}
.lci-mq:hover .lci-track{animation-play-state:paused}
@keyframes lci-x{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.lci-it{display:flex;align-items:center;gap:6px;padding-right:32px;white-space:nowrap}
.lci-ic{width:16px;height:16px;border-radius:4px;border:1px solid currentColor;display:inline-flex;align-items:center;justify-content:center;font-family:"Fragment Mono",monospace;font-size:7px;font-weight:400;letter-spacing:0}
.lci-mut{color:var(--mut)}
.lci-logo{display:flex;align-items:center;height:36px;padding-right:56px}
.lci-logo img{display:block;width:auto;filter:var(--lf);opacity:.9}
.lci-cta{margin:56px var(--pad) 0;display:flex;flex-direction:column;align-items:flex-start;gap:18px}
.lci-form{width:100%;max-width:880px;display:grid;grid-template-columns:1fr 1fr 2fr auto;gap:0 24px;align-items:end}
.lci-in{width:100%;font:inherit;font-size:16px;font-weight:500;letter-spacing:-.01em;color:var(--fg);background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:8px 0;outline:none;resize:none;appearance:none;line-height:1.4}
.lci-in::placeholder{color:var(--mut)}
.lci-in:focus{border-bottom-color:var(--fg)}
.lci-ta{height:38px;overflow:hidden}
.lci-send{font:inherit;font-size:16px;font-weight:500;letter-spacing:-.01em;color:var(--fg);background:none;border:0;border-bottom:1px solid var(--fg);padding:8px 0;cursor:pointer;white-space:nowrap;line-height:1.4}
.lci-send:hover{opacity:.6}
@media (max-width:809px){.lci-form{grid-template-columns:1fr;gap:4px}.lci-send{justify-self:start;margin-top:14px}}
.lci-q{margin:0;font-size:24px;letter-spacing:-.02em;line-height:1.1}
.lci-mail{color:var(--mut);text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s,color .3s}
.lci-mail:hover{color:var(--fg);background-size:100% 1px}
@media (max-width:809px){.lci-logo{padding-right:40px}.lci-logo img{transform:scale(.85)}.lci-b{padding-top:16px;padding-bottom:64px}.lci-cta{margin-top:40px}.lci-row{grid-template-columns:1fr;row-gap:10px;padding-top:12px;padding-bottom:12px}}
@media (prefers-reduced-motion:reduce){.lci-track{animation:none}}
`

// Formulário do bloco final: abre o e-mail já preenchido para o estúdio
function LCIForm() {
    const [name, setName] = React.useState("")
    const [mail, setMail] = React.useState("")
    const [msg, setMsg] = React.useState("")
    const [sent, setSent] = React.useState(false)
    const submit = (e: React.FormEvent) => {
        e.preventDefault()
        const subject = "Projeto — " + (name || "contato pelo site")
        const body =
            msg + "\n\n" + name + (mail ? "\n" + mail : "")
        window.location.href =
            "mailto:" +
            EMAIL +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(body)
        setSent(true)
    }
    return (
        <form className="lci-form" onSubmit={submit}>
            <input
                className="lci-in"
                name="Nome"
                placeholder="Nome"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <input
                className="lci-in"
                type="email"
                name="E-mail"
                placeholder="E-mail"
                autoComplete="email"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
                required
            />
            <textarea
                className="lci-in lci-ta"
                name="Mensagem"
                placeholder="Mensagem"
                rows={1}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                required
            />
            <button className="lci-send" type="submit">
                {sent ? "Enviado" : "Enviar"}
            </button>
        </form>
    )
}

export function LCIBlock(props: any) {
    const dark = props.theme === "dark"
    const ref = React.useRef<HTMLElement>(null)
    const [pad, setPad] = React.useState(0)
    React.useEffect(() => {
        // alinha com a margem da logo no topo do site
        const fit = () => {
            const el = ref.current
            const logo = document.querySelector(
                '[aria-label="LUCI Studio"]'
            ) as HTMLElement | null
            if (!el || !logo) return
            setPad(
                Math.max(
                    0,
                    Math.round(
                        logo.getBoundingClientRect().left -
                            el.getBoundingClientRect().left
                    )
                )
            )
        }
        fit()
        const t = setTimeout(fit, 600)
        window.addEventListener("resize", fit)
        return () => {
            clearTimeout(t)
            window.removeEventListener("resize", fit)
        }
    }, [])
    const vars: any = {
        "--fg": dark ? "#FFFFFF" : "#000000",
        "--bg": dark ? "#000000" : "transparent",
        "--mut": dark ? "rgba(255,255,255,.4)" : "rgba(0,0,0,.4)",
        "--line": dark ? "rgba(255,255,255,.15)" : "rgba(0,0,0,.1)",
        "--lf": dark ? "invert(1)" : "none",
        "--pad": pad + "px",
    }
    const clients = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS]
    return (
        <section
            ref={ref}
            className="lci-b"
            style={{ ...vars, ...(props.style || {}) }}
        >
            <style>{BLOCK_CSS}</style>
            <div className="lci-row">
                <span className="lci-lab">Parceiros</span>
                <div className="lci-mq">
                    <div
                        className="lci-track rev"
                        style={{ ["--dur" as any]: "100s" }}
                    >
                        {clients.map(([name, file, h], i) => (
                            <span
                                className="lci-logo"
                                key={i}
                                aria-hidden={i >= CLIENTS.length}
                            >
                                <img
                                    src={LOGO_BASE + file}
                                    alt={name}
                                    style={{ height: h }}
                                    loading="eager"
                                    draggable={false}
                                />
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="lci-cta">
                <p className="lci-q">Vamos criar juntos?</p>
                <LCIForm />
            </div>
        </section>
    )
}

// Override: troca a camada pelo bloco (fundo claro)
export function withLCIBlock(Component): ComponentType {
    return (props: any) => (
        <LCIBlock style={{ ...props.style, height: "auto" }} />
    )
}

// Override: versão escura
export function withLCIBlockDark(Component): ComponentType {
    return (props: any) => (
        <LCIBlock theme="dark" style={{ ...props.style, height: "auto" }} />
    )
}

// Organização editorial de Work — áreas e âncoras independentes do CMS.
const AREA_DATA = [
    [
        "branding",
        "Branding",
        "Identidades visuais e sistemas de marca, do conceito às aplicações.",
    ],
    [
        "ai-video",
        "Vídeo com IA",
        "Filmes criados com inteligência artificial e 3D, da pesquisa visual à finalização.",
    ],
    [
        "ai-foto",
        "Imagem com IA",
        "Stills, editoriais e imagens de produto com IA, com atenção à luz, à textura e ao detalhe.",
    ],
    [
        "motion",
        "Motion",
        "Marcas, livros e campanhas em movimento: animação, ritmo e tipografia.",
    ],
    [
        "design-grafico",
        "Design gráfico",
        "Layouts e peças editoriais que levam a identidade para diferentes formatos.",
    ],
    [
        "ilustracao",
        "Ilustração",
        "Ilustrações desenhadas à mão e animadas para campanhas, editoriais e estudos autorais.",
    ],
]
const WORK_CSS = `
[data-luci-work-root]{padding-top:100px!important;gap:0!important}
[data-luci-work-filter-hidden]{display:none!important}
.lci-work-intro{height:0!important;min-height:0!important;padding:0!important;font-family:Switzer,sans-serif;color:#000}
.lci-work-intro h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.lci-work-intro nav{position:fixed;left:28px;top:50%;transform:translateY(-50%);width:180px;z-index:20;display:flex;flex-direction:column;align-items:flex-start;gap:3px}
.lci-work-intro button{font-family:Switzer,Arial,sans-serif;font-size:16px;font-weight:400;letter-spacing:-.025em;line-height:1.2;text-transform:none;color:#ccc;background:none;border:0;padding:0;text-align:left;cursor:pointer;transition:color .2s}
.lci-work-intro button[aria-pressed="true"]{font-family:Switzer,Arial,sans-serif;font-size:16px;font-weight:400;color:#000;letter-spacing:-.025em}
.lci-work-intro button:hover{color:#000}
.lci-work-intro button:focus-visible{outline:1px solid #000;outline-offset:5px}
[data-luci-work-root] [data-framer-name="Section Projects"]{width:min(48vw,700px)!important;margin:0 auto!important;gap:30px!important;overflow:visible!important}
[data-luci-work-root] .lci-area{padding:0 0 24px;border:0;font-family:Switzer,sans-serif;color:#000}
[data-luci-work-root] .lci-area h2{font-size:14px;font-weight:400;margin:0 0 8px}
[data-luci-work-root] .lci-area>p{font-size:13px;line-height:1.45;max-width:460px;color:#777;margin:0}
[data-luci-work-root] [data-framer-name="Project Title"] p{font-size:16px!important;line-height:1.3!important}
[data-luci-work-media-gallery]{display:flex!important;flex-direction:column!important;align-items:center!important;gap:32px!important;width:100%!important;overflow:visible!important}
[data-luci-work-media-card]{width:var(--luci-work-width,76%)!important;flex:none!important;align-self:center!important;margin-inline:auto!important;min-width:0!important;height:auto!important}
[data-luci-work-media-card]>div{width:100%!important;height:auto!important}
[data-luci-work-media-card] [data-framer-name="Content Wrapper"]{height:auto!important;aspect-ratio:var(--luci-work-ratio,4/5)!important;min-height:0!important;width:100%!important}
[data-luci-work-media-card] [data-framer-name="Content Wrapper"]>div{width:100%!important;height:100%!important;position:absolute!important;inset:0!important}
[data-luci-work-media-card] img{object-fit:contain!important}
[data-luci-work-media-card] p{font-size:11px!important;line-height:1.4!important}
[data-luci-work-root] .luci-new-motion video{margin-inline:auto;max-height:70vh;height:auto}
[data-luci-work-root] .luci-new-motion h3{font-size:17px}
[data-luci-work-root] .luci-new-motion p{font-size:13px;color:#777;line-height:1.5}
[data-luci-work-root] .luci-work-batch{margin-top:24px}
[data-luci-work-root] .luci-work-batch-grid{display:flex;flex-direction:column;align-items:center;gap:32px}
[data-luci-work-root] .luci-work-batch figure{width:76%}
[data-luci-work-root] .luci-work-batch figure:nth-child(3n+2){width:100%}
[data-luci-work-root] .luci-work-batch-media{aspect-ratio:auto;background:transparent;max-height:none}
[data-luci-work-root] .luci-work-batch img,[data-luci-work-root] .luci-work-batch video{height:auto;max-height:70vh;object-fit:contain}
[data-luci-work-root] .luci-work-batch h3{font-size:17px}
[data-luci-work-root] .luci-work-batch article>p{font-size:13px;line-height:1.5;color:#777}

[data-luci-work-root] .lci-area>h2,[data-luci-work-root] .lci-area>p{display:none}
[data-luci-work-root] .lci-area{padding:0}
[data-luci-work-root] [data-framer-name="Project Title"] p{font-family:"Fragment Mono",monospace!important;font-size:11px!important}
[data-luci-work-media-gallery]{gap:20px!important}
[data-luci-work-media-card]{max-width:calc(36vh * var(--luci-work-aspect,0.8))!important}
[data-luci-work-root] .luci-work-batch-grid{gap:20px}
[data-luci-work-root] .luci-work-batch figure{width:66%}
[data-luci-work-root] .luci-work-batch img,[data-luci-work-root] .luci-work-batch video,[data-luci-work-root] .luci-new-motion video{max-height:36vh}
[data-luci-work-root] .luci-work-batch h3,[data-luci-work-root] .luci-new-motion h3{font-family:"Fragment Mono",monospace;font-size:11px;font-weight:400}
[data-luci-work-root] .luci-work-batch article>p,[data-luci-work-root] .luci-new-motion p{font-size:11px;max-width:440px;margin-inline:auto}
@media(max-width:809px){
[data-luci-work-root]{padding-top:140px!important}
.lci-work-intro nav{left:15px;right:15px;top:64px;transform:none;width:auto;flex-direction:row;flex-wrap:wrap;gap:5px 18px;background:#fff;padding:10px 0}
.lci-work-intro button,.lci-work-intro button[aria-pressed="true"]{font-size:13px;letter-spacing:0}
[data-luci-work-root] [data-framer-name="Section Projects"]{width:100%!important;max-width:600px!important;gap:44px!important}
[data-luci-work-media-card]{width:var(--luci-work-width,86%)!important}
[data-luci-work-root] .luci-work-batch figure{width:86%}
}
[data-luci-work-secondary]{display:none!important}
[data-luci-work-root] [data-framer-name="Sticky Area"]{display:none!important}
[data-luci-work-media-card]{width:100%!important;max-width:none!important}
[data-luci-work-media-card] [data-framer-name="Content Wrapper"]{aspect-ratio:16/9!important}
[data-luci-work-media-card] img{object-fit:cover!important}
[data-luci-work-media-card] p{display:none!important}
[data-luci-work-root] .luci-work-batch figure:not(:first-child){display:none}
[data-luci-work-root] .luci-work-batch figure{width:100%!important}
[data-luci-work-root] .luci-work-batch-media{aspect-ratio:16/9!important;overflow:hidden}
[data-luci-work-root] .luci-work-batch img,[data-luci-work-root] .luci-work-batch video{width:100%;height:100%;max-height:none;object-fit:cover}
[data-luci-work-root] .luci-work-batch article>h3,[data-luci-work-root] .luci-work-batch article>p,[data-luci-work-root] .luci-work-batch figcaption,[data-luci-work-root] .luci-work-batch article>nav,[data-luci-work-root] .luci-new-motion>h3,[data-luci-work-root] .luci-new-motion>p{display:none}
[data-luci-work-root] .luci-new-motion video{width:100%!important;height:auto;aspect-ratio:16/9;max-height:none;object-fit:cover}
.luci-project-info{width:100%;display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:12px 0 36px;font:11px monospace;color:#111}
.luci-project-info>button,.luci-project-dialog>button{font:11px monospace;background:none;border:0;padding:5px 0;text-decoration:underline;cursor:pointer;color:#111}
.luci-project-dialog{width:min(520px,calc(100vw - 48px));box-sizing:border-box;border:0;padding:32px;color:#111;background:#fff}
.luci-project-dialog::backdrop{background:rgba(0,0,0,.45)}
.luci-project-dialog>button{display:block;margin-left:auto}
.luci-project-dialog h2{font:24px Switzer,sans-serif;margin:24px 0 16px}
.luci-project-dialog p{font:16px/1.6 Switzer,sans-serif;white-space:pre-wrap}

.luci-project-info>button{display:none}
.luci-project-info[data-luci-details-active]>button{display:block;position:fixed;right:28px;top:50%;transform:translateY(-50%);z-index:1000;font-size:12px;padding:12px 0;background:white}
body[data-luci-work-page] button[aria-label="Edit Framer Content"]{display:none!important}
@media(max-width:809px){.luci-project-info[data-luci-details-active]>button{right:15px;font-size:11px}}


@media(min-width:810px) and (max-width:1199px){.lci-work-intro nav{width:220px}.lci-work-intro button,.lci-work-intro button[aria-pressed="true"]{font-size:16px}}
@media(max-width:809px){.lci-work-intro button,.lci-work-intro button[aria-pressed="true"]{font-size:15px;font-weight:500;line-height:1.3;letter-spacing:-.01em;text-transform:none}}

[data-luci-work-root] [data-framer-name="Project Container"]{padding:0!important;gap:0!important}
[data-luci-project-number]{gap:0!important;width:var(--luci-project-width)!important;max-width:none!important;margin-inline:auto!important;position:relative!important;overflow:visible!important;flex:none!important}
[data-luci-work-root] [data-framer-name="Section Projects"]{gap:22px!important}
[data-luci-work-root] .luci-work-batch-grid{gap:22px!important}
[data-luci-work-root] .luci-work-batch article{margin-bottom:22px!important}
.luci-project-info{padding:0!important;height:0!important;min-height:0!important;position:static!important}
.luci-project-info>span{display:none}
.luci-project-info::before{content:attr(data-number);position:absolute;bottom:0;left:-38px;font:10px monospace;color:#111}
[data-luci-project-side="right"]>.luci-project-info::before{left:auto;right:-38px}
@media(max-width:809px){[data-luci-project-number]{width:calc(var(--luci-project-width) * .85)!important}.luci-project-info::before{left:-24px}[data-luci-project-side="right"]>.luci-project-info::before{right:-24px}}

[data-luci-project-number]{width:100%!important}
[data-luci-project-number]>[data-luci-work-media-gallery],[data-luci-project-number]>.luci-work-batch-grid,[data-luci-project-number]>video{transform:scale(var(--luci-focus-scale,.48));transform-origin:center;transition:transform .22s ease-out;will-change:transform}
.luci-project-info::before{left:var(--luci-number-inset,-34px)!important;bottom:var(--luci-number-bottom,0)!important;transition:left .22s ease-out,right .22s ease-out,bottom .22s ease-out}
[data-luci-project-side="right"]>.luci-project-info::before{left:auto!important;right:var(--luci-number-inset,-34px)!important}
@media(prefers-reduced-motion:reduce){[data-luci-project-number]>*{transition:none!important}}

[data-luci-work-root] .lci-b{display:none!important}
`

// Curadoria exclusiva de Work. Os arquivos e as páginas dos projetos são preservados.
const WORK_OMITTED_CAPTIONS = new Set([
    "EMA_03.JPG",
    "EDX_02.JPG",
    "BAM_03.JPG",
    "AYS_01.JPG",
    "MSC_01.JPG",
    "IA — Cena do filme",
    "Google — Imagem em movimento",
    "Vision — Caimento do tecido",
    "UltraSoft — Fibras e volume",
    "UltraSoft — Toalhas",
    "Anel e esboços",
    "Conjunto de joias",
    "BVLGARI — Retrato ilustrado",
    "BVLGARI — Cena da boutique",
    "Index — Símbolo",
])
function WorkSelection() {
    React.useEffect(() => {
        const apply = () => {
            document
                .querySelectorAll('[data-framer-name="Project Title"] p')
                .forEach((paragraph) => {
                    if (paragraph.textContent?.trim() !== "Flávia Aranha")
                        return
                    let project = paragraph.parentElement
                    while (
                        project &&
                        !project.querySelector(
                            '[data-framer-name^="Project Item "]'
                        )
                    )
                        project = project.parentElement
                    project?.parentElement?.setAttribute(
                        "data-lci-work-hidden",
                        ""
                    )
                })

            document
                .querySelectorAll('[data-framer-name^="Project Item "]')
                .forEach((node) => {
                    const item = node as HTMLElement
                    if (
                        item.parentElement?.closest(
                            '[data-framer-name^="Project Item "]'
                        )
                    )
                        return
                    const caption = Array.from(item.querySelectorAll("p")).map(
                        (p) => p.textContent?.trim() || ""
                    )
                    const hidden = caption.some((text) =>
                        WORK_OMITTED_CAPTIONS.has(text)
                    )
                    if (hidden) item.setAttribute("data-lci-work-hidden", "")
                    else item.removeAttribute("data-lci-work-hidden")
                })
        }
        apply()
        const observer = new LuciObserver(apply)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
            observer.disconnect()
            document
                .querySelectorAll("[data-lci-work-hidden]")
                .forEach((item) => item.removeAttribute("data-lci-work-hidden"))
        }
    }, [])
    return <style>{"[data-lci-work-hidden]{display:none!important}"}</style>
}

function installWorkDetails(
    project: HTMLElement,
    title: string,
    description: string
) {
    if (project.querySelector(":scope > .luci-project-info")) return
    const row = document.createElement("div")
    row.className = "luci-project-info"
    const name = document.createElement("span")
    name.textContent = title
    const button = document.createElement("button")
    button.type = "button"
    button.textContent = "DETALHES"
    button.setAttribute("aria-label", "Detalhes de " + title)
    const dialog = document.createElement("dialog")
    dialog.className = "luci-project-dialog"
    const close = document.createElement("button")
    close.type = "button"
    close.textContent = "FECHAR ×"
    const heading = document.createElement("h2")
    heading.textContent = title
    const body = document.createElement("p")
    body.textContent = description
    dialog.append(close, heading, body)
    button.onclick = () => dialog.showModal()
    close.onclick = () => dialog.close()
    dialog.onclick = (event) => {
        if (event.target === dialog) {
            const r = dialog.getBoundingClientRect()
            if (
                event.clientX < r.left ||
                event.clientX > r.right ||
                event.clientY < r.top ||
                event.clientY > r.bottom
            )
                dialog.close()
        }
    }
    row.append(name, button, dialog)
    project.append(row)
}

type WorkMedia = { src: string; poster: string; video: boolean }
type WorkEntry = {
    media: WorkMedia[]
    key: string
    title: string
    area: string
    description: string
    src: string
    poster: string
    video: boolean
    ratio: number
}
// Número que conta do 0 até o valor (e de um valor ao outro ao trocar o tema)
function CountUp({ value, delay = 0 }: { value: number; delay?: number }) {
    const [shown, setShown] = React.useState(0)
    const from = React.useRef(0)
    React.useEffect(() => {
        const start = from.current
        const end = value
        if (start === end) return
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            from.current = end
            setShown(end)
            return
        }
        let raf = 0
        let t0 = 0
        const dur = 900 + Math.min(600, Math.abs(end - start) * 25)
        const timer = window.setTimeout(() => {
            const step = (t: number) => {
                if (!t0) t0 = t
                const k = Math.min(1, (t - t0) / dur)
                const e = 1 - Math.pow(1 - k, 3)
                const v = Math.round(start + (end - start) * e)
                setShown(v)
                from.current = v
                if (k < 1) raf = requestAnimationFrame(step)
            }
            raf = requestAnimationFrame(step)
        }, delay)
        return () => {
            window.clearTimeout(timer)
            cancelAnimationFrame(raf)
        }
    }, [value, delay])
    return <>{shown}</>
}

// primeira frase da descrição, curta (legenda da Work)
function shortDescription(text: string) {
    const t = (text || "").replace(/\s+/g, " ").trim()
    if (!t) return ""
    const m = t.match(/^.*?[.!?](?=\s|$)/)
    const first = m ? m[0] : t
    return first.length > 120 ? first.slice(0, 117).trim() + "…" : first
}

// Work: filtros em texto grande (ativo preto, resto cinza claro), ícones de
// grade/lista e legendas grandes com número — proposta aprovada em nov/2026
const CVB_WORK_CSS = `
.lci-work-intro .luci-cvb{display:grid;grid-template-columns:minmax(280px,1fr) minmax(0,3fr);column-gap:48px;align-items:start}
.lci-work-intro .luci-cvb .luci-cvb-side{position:sticky;top:110px;align-self:start}
.lci-work-intro .luci-cvb h1{font:500 64px/.9 Switzer,Arial,sans-serif!important;letter-spacing:-.05em!important;margin:0 0 22px!important;color:#111}
.lci-work-intro .luci-cvb h1>span{position:relative;display:inline-block}
.lci-work-intro .luci-cvb h1 sup{position:absolute;top:.08em;left:100%;margin-left:.12em;font:500 11px/1 Switzer,Arial,sans-serif;letter-spacing:0;color:#A3A3A3}
.luci-cvb-bar{display:flex;justify-content:space-between;align-items:center;font:500 20px/1.15 Switzer,Arial,sans-serif;letter-spacing:-.03em;color:#111}
.luci-cvb-filtro{display:flex;align-items:center;gap:10px}
.lci-work-intro .luci-cvb .luci-cvb-clear{font:500 11px/1 Switzer,Arial,sans-serif!important;letter-spacing:.04em!important;text-transform:uppercase;background:#111;color:#fff!important;padding:7px 10px;border-radius:99px;cursor:pointer}
.luci-cvb-views{display:flex;margin-right:-11px}
.lci-work-intro .luci-cvb .luci-cvb-views button{width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#BDBDBD;cursor:pointer;transition:color .2s}
.lci-work-intro .luci-cvb .luci-cvb-views button[aria-pressed="true"],.lci-work-intro .luci-cvb .luci-cvb-views button:hover{color:#111}
.lci-work-intro .luci-cvb .luci-cvb-filters{position:static!important;left:auto!important;right:auto!important;top:auto!important;transform:none!important;width:auto!important;background:none!important;padding:0!important;margin:14px 0 0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:flex-start!important;gap:2px!important;z-index:auto!important}
.lci-work-intro .luci-cvb .luci-cvb-filters button sup{font:500 11px/1 Switzer,Arial,sans-serif;letter-spacing:0;margin-left:4px;vertical-align:super;color:#BDBDBD}
.lci-work-intro .luci-cvb .luci-cvb-filters button{font:500 20px/1.15 Switzer,Arial,sans-serif!important;letter-spacing:-.03em!important;color:#111!important;text-decoration:none;cursor:pointer;transition:color .2s}
.lci-work-intro .luci-cvb .luci-cvb-filters button:not(.is-on){color:#BDBDBD!important}
.lci-work-intro .luci-cvb .luci-cvb-filters button:not(.is-on):hover{color:#111!important}
.luci-cvb-rule{height:1px;background:#E8E8E8;border:0;margin:18px 0 0}
.luci-template-gallery.luci-cvb-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:56px 20px!important;align-items:start!important;columns:auto}
.luci-cvb-grid .luci-template-card{margin:0!important;display:block;width:100%}
.luci-cvb-grid .luci-template-image{position:relative;display:block;width:100%;aspect-ratio:4/5!important;border-radius:0!important;overflow:hidden;background:#f2f2f2}
.luci-cvb-grid .luci-template-image img,.luci-cvb-grid .luci-template-image video{position:absolute!important;inset:0;width:100%!important;height:100%!important;max-height:none;object-fit:cover;display:block;border-radius:0!important}
.luci-cvb-grid .luci-template-image::after{display:none}
.luci-cvb-grid .luci-template-hover{display:none!important}
.luci-cvb-grid .luci-template-card,.luci-cvb-grid .luci-template-image,.luci-cvb-grid .luci-template-image img,.luci-cvb-grid .luci-template-image video{transform:none!important;transition:none!important;animation:none!important}
.luci-cvb-cap{display:flex!important;flex-direction:column;align-items:flex-start;padding-top:12px!important;min-height:0!important;font:500 20px/1.15 Switzer,Arial,sans-serif;letter-spacing:-.03em;color:#111}
.lci-work-intro .luci-cvb .luci-cvb-cap>button{font:inherit!important;letter-spacing:inherit!important;color:#111;text-align:left;cursor:pointer}
.lci-work-intro .luci-cvb .luci-cvb-cap>span{opacity:1!important;transform:none!important;visibility:visible!important}
.luci-cvb-n{font-size:11px;letter-spacing:0;color:#A3A3A3;margin-bottom:3px}
.luci-cvb-area{color:#A3A3A3}
.luci-cvb-list{display:flex;flex-direction:column}
.lci-work-intro .luci-cvb .luci-cvb-row{display:flex;align-items:center;gap:14px;padding:10px 0;border-bottom:1px solid #E8E8E8;text-align:left;cursor:pointer;width:100%}
.luci-cvb-row img,.luci-cvb-row video{width:64px;height:80px;object-fit:cover;flex:none;display:block;background:#f2f2f2}
.luci-cvb-row span{display:flex;flex-direction:column;min-width:0;font:500 16px/1.2 Switzer,Arial,sans-serif;letter-spacing:-.03em;color:#111}
.luci-cvb-row small{font-size:inherit;letter-spacing:inherit;color:#A3A3A3;margin-top:0}
.lci-work-intro .luci-cvb .luci-cvb-row:hover span{color:#A3A3A3}
/* Projeto aberto no mesmo visual do Work */
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits{display:flex!important;flex-direction:column;align-items:flex-start;margin:0 30px!important;padding:120px 0 48px!important;border:0!important;gap:0!important;font:500 20px/1.15 Switzer,Arial,sans-serif;letter-spacing:-.03em;color:#111}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits h2{font:500 64px/.95 Switzer,Arial,sans-serif!important;letter-spacing:-.05em!important;margin:0!important;max-width:14ch;color:#111}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-area{color:#A3A3A3;margin-top:14px}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits>div{display:flex;flex-direction:column;align-items:flex-start;margin-top:32px;max-width:760px}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-meta{font:inherit!important;letter-spacing:inherit!important;text-transform:none!important;color:#A3A3A3!important;margin:0 0 14px!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits p{font:500 20px/1.3 Switzer,Arial,sans-serif!important;letter-spacing:-.02em!important;color:#555!important;margin:0!important;max-width:760px}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits button{font:500 20px/1.15 Switzer,Arial,sans-serif!important;letter-spacing:-.03em!important;color:#111!important;text-decoration:none!important;margin-top:28px;padding:0;background:none;border:0;cursor:pointer}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits button::before{content:"← "}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits button:hover{color:#A3A3A3!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px!important;align-items:start!important;padding:24px 30px 140px!important;counter-reset:none}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure{grid-column:auto!important;width:100%!important;height:auto!important;max-width:none!important;margin:0!important;align-self:start!important;background:#f2f2f2!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure:first-child{grid-column:1/-1!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure::before{content:none!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure:first-child{background:none!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure:first-child img,.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure:first-child video{max-height:88vh!important;object-fit:contain!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure img,.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story>figure video{width:100%!important;height:auto!important;max-height:none!important;max-width:100%!important;object-fit:cover!important}
@media(max-width:809px){
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits{margin:0 16px!important;padding:90px 0 32px!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-credits h2{font-size:46px!important}
.lci-work-intro .luci-cvb .luci-template-modal .luci-project-story{grid-template-columns:1fr!important;gap:10px!important;padding:16px 16px 100px!important}
}
@media(max-width:1199px){.luci-template-gallery.luci-cvb-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:809px){
.lci-work-intro .luci-cvb{grid-template-columns:1fr;row-gap:22px}
.lci-work-intro .luci-cvb .luci-cvb-side{position:static}
.lci-work-intro .luci-cvb h1{font-size:46px!important;line-height:.95!important;letter-spacing:-.045em!important;margin-bottom:40px!important}
.luci-cvb-bar,.lci-work-intro .luci-cvb .luci-cvb-filters button,.luci-cvb-cap{font-size:20px!important}
.luci-cvb-row span{font-size:16px!important}
.lci-work-intro .luci-cvb .luci-cvb-filters{margin-top:18px!important}
.luci-template-gallery.luci-cvb-grid{grid-template-columns:1fr!important;gap:40px!important}
.luci-cvb-n{margin-bottom:4px}
.luci-cvb-row img,.luci-cvb-row video{width:64px;height:80px}
}
`

const WORK_TEMPLATE_CSS = `
[data-luci-work-root]:has(.luci-template){padding-top:110px!important}
[data-luci-work-root] [data-framer-name="Section Projects"]{display:none!important}
.lci-work-intro:has(.luci-template){height:auto!important;width:100%!important;padding:0 15px 100px!important;box-sizing:border-box}
.lci-work-intro .luci-template h1{position:static!important;width:auto!important;height:auto!important;overflow:visible!important;clip-path:none!important;font:500 clamp(64px,9.6vw,160px)/1 Switzer,Arial,sans-serif;letter-spacing:-.065em;margin:42px 0 110px;color:#000}
.luci-template-controls{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-bottom:115px;font:500 16px/1.4 Switzer,Arial,sans-serif;letter-spacing:-.01em}
.luci-template-control{display:grid;grid-template-columns:110px 1fr;align-items:start}
.luci-template .luci-template-controls nav{position:static!important;transform:none!important;width:auto!important;display:flex!important;flex-direction:column!important;gap:0!important;align-items:start!important;background:none!important;padding:0!important}
.lci-work-intro .luci-template button{font:inherit;color:#111;background:none;border:0;padding:0;cursor:pointer;text-align:left;letter-spacing:0}
.luci-template-controls button,.luci-template-controls button[aria-pressed="true"]{font:500 16px/1.4 Switzer,Arial,sans-serif!important;color:#111!important;letter-spacing:-.01em!important}
.luci-template-controls button[aria-pressed="true"]{color:#aaa!important}
.luci-template button:focus-visible{outline:1px solid #111;outline-offset:4px}
.luci-template-gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;align-items:start}.luci-template-column{min-width:0}
.luci-template-card{break-inside:avoid;margin:0 0 76px;display:inline-block;width:100%;vertical-align:top}
.luci-template-image{display:block!important;width:100%;position:relative;overflow:hidden;background:#f5f5f5}
.luci-template-image img,.luci-template-image video{width:100%;height:auto;display:block;object-fit:cover}
.luci-template-image::after{content:'+';position:absolute;inset:0;display:grid;place-items:center;font:200 90px/1 Switzer,sans-serif;color:#fff;mix-blend-mode:difference;opacity:0;transition:opacity .18s}
.luci-template-image:hover::after{opacity:1}
.luci-template-caption{font:500 16px/1.4 Switzer,Arial,sans-serif;letter-spacing:-.01em;display:flex;align-items:baseline;gap:7px;padding-top:10px}
.luci-template-caption span{color:#888}
.luci-template-caption .luci-template-details{margin-left:auto;font-size:10px;text-decoration:underline;opacity:0}
.luci-template-card:hover .luci-template-details,.luci-template-details:focus-visible{opacity:1}
.luci-template-gallery[data-view="grid"]{columns:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:65px 6px}
.luci-template-gallery[data-view="grid"] .luci-template-card{margin:0}
.luci-template-gallery[data-view="grid"] .luci-template-image{aspect-ratio:1;height:auto!important;position:relative}
.luci-template-gallery[data-view="grid"] .luci-template-image img,.luci-template-gallery[data-view="grid"] .luci-template-image video{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover;object-position:center}
.luci-template-gallery[data-view="grid"] .luci-template-caption{min-height:42px}
.luci-template-gallery[data-view="grid"] img,.luci-template-gallery[data-view="grid"] video{height:100%}
.luci-template-gallery[data-view="list"]{columns:auto;display:flex;flex-direction:column;gap:0}
.luci-template-gallery[data-view="list"] .luci-template-card{display:grid;grid-template-columns:130px 1fr;gap:25px;border-top:1px solid #ddd;padding:16px 0;margin:0}
.luci-template-gallery[data-view="list"] .luci-template-image{aspect-ratio:16/9}
.luci-template-gallery[data-view="list"] img,.luci-template-gallery[data-view="list"] video{height:100%}
.luci-template-gallery[data-view="list"] .luci-template-caption{font-size:16px!important;line-height:1.4;align-items:center;padding:0}
.luci-template-gallery[data-view="list"] .luci-template-caption button{font-size:16px!important;line-height:1.4}
.luci-template-gallery[data-view="list"] .luci-template-caption .luci-template-details{font-size:12px!important;letter-spacing:.02em}
.luci-template-gallery[data-view="list"] .luci-template-details{opacity:1}
.luci-template-modal{padding:0;border:0;background:white;color:#111;width:min(960px,85vw);max-width:none;max-height:92vh;overflow:auto}
.luci-template-modal::backdrop{background:rgba(255,255,255,.96)}
.luci-template-modal img,.luci-template-modal video{display:block;width:100%;max-height:80vh;height:auto;object-fit:contain}
.luci-template-modal header{display:flex;justify-content:space-between;gap:20px;padding:16px 0;font:500 16px Switzer,sans-serif;letter-spacing:-.01em}
.luci-template-modal h2{font:28px Switzer,sans-serif;margin:24px 0 12px}
.luci-template-modal p{font:16px/1.6 Switzer,sans-serif;max-width:720px;white-space:pre-wrap;margin:0 0 40px}
@media(max-width:809px){[data-luci-work-root]:has(.luci-template){padding-top:80px!important}.lci-work-intro .luci-template h1{font-size:clamp(50px,11vw,86px);margin:25px 0 65px}.luci-template-controls{gap:16px;margin-bottom:65px}.luci-template-control{grid-template-columns:65px 1fr}.luci-template-controls button,.luci-template-controls button[aria-pressed="true"]{font-size:13px!important}.luci-template-gallery{grid-template-columns:repeat(2,minmax(0,1fr))}.luci-template-gallery[data-view="grid"]{grid-template-columns:repeat(2,minmax(0,1fr))}.luci-template-caption{font-size:12px;flex-wrap:wrap}.luci-template-caption .luci-template-details{opacity:1}.luci-template-card{margin-bottom:40px}.luci-template-modal{width:90vw}.luci-template-gallery[data-view="list"] .luci-template-caption{font-size:14px!important}
.luci-template-gallery[data-view="list"] .luci-template-caption button{font-size:14px!important}
.luci-template-gallery[data-view="list"] .luci-template-caption .luci-template-details{font-size:11px!important}}
@media(prefers-reduced-motion:reduce){.luci-template-image::after{transition:none}}

.luci-template-image::after{display:none!important}
/* Work: arrastar a imagem pra cima (com limite) revela o + e as infos */
.luci-template-gallery:not([data-view="list"]) .luci-template-card{position:relative;--lift:clamp(48px,4.8vw,76px)}
.luci-template-gallery:not([data-view="list"]) .luci-template-image{z-index:2;transform:translateY(var(--y,0px));transition:transform .55s cubic-bezier(.22,.8,.24,1);cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.luci-template-gallery:not([data-view="list"]) .luci-template-image img,.luci-template-gallery:not([data-view="list"]) .luci-template-image video{-webkit-user-drag:none;pointer-events:none}
.luci-template-gallery:not([data-view="list"]) .luci-template-card.is-dragging .luci-template-image{transition:none;cursor:grabbing}
.luci-template-hover{position:relative;z-index:1;display:block!important;width:100%;height:var(--lift,60px);margin-top:calc(-1 * var(--lift,60px));min-height:0!important;padding:0!important;border:0!important;background:#fff!important;overflow:hidden;opacity:var(--p,0);transition:opacity .3s ease;cursor:pointer}
.luci-template-gallery:not([data-view="list"]) .luci-template-card.is-dragging .luci-template-hover{transition:none}
.luci-template-hover::before,.luci-template-hover::after{content:'';position:absolute;left:50%;top:50%;background:#777;transform:translate(-50%,-50%)}
.luci-template-hover::before{width:clamp(30px,2.6vw,44px);height:1px}
.luci-template-hover::after{width:1px;height:clamp(30px,2.6vw,44px)}
@media(hover:hover) and (min-width:810px){
.luci-template-gallery:not([data-view="list"]) .luci-template-caption>span,.luci-template-gallery:not([data-view="list"]) .luci-template-caption .luci-template-details{opacity:var(--p,0);transition:opacity .3s ease}
.luci-template-gallery:not([data-view="list"]) .luci-template-card.is-dragging .luci-template-caption>span,.luci-template-gallery:not([data-view="list"]) .luci-template-card.is-dragging .luci-template-caption .luci-template-details{transition:none}
.luci-template-gallery:not([data-view="list"]) .luci-template-card:hover:not(.is-dragging):not(.is-open) .luci-template-image{transform:translateY(-6px)}
.luci-template-gallery:not([data-view="list"]) .luci-template-card:focus-within{--p:1}
}
@media(hover:none),(max-width:809px){.luci-template-hover{display:none!important}.luci-template-gallery:not([data-view="list"]) .luci-template-image{transform:none!important;cursor:pointer}}
.luci-template-gallery[data-view="list"] .luci-template-hover{display:none!important}
@media(prefers-reduced-motion:reduce){.luci-template-image,.luci-template-hover,.luci-template-caption>span,.luci-template-details{transition:none!important}}

.luci-template-modal{position:fixed;inset:0;margin:0;width:100vw!important;height:100dvh;max-height:none!important;max-width:none!important;padding:0!important;overflow-y:auto;background:#fff;border:0}
.luci-template-modal header{position:fixed;top:20px;left:50%;transform:translateX(-50%);width:min(560px,calc(100% - 40px));box-sizing:border-box;z-index:20;display:flex;align-items:center;justify-content:space-between;background:rgba(240,240,240,.86);backdrop-filter:blur(16px);border-radius:40px;padding:12px 20px!important;font:13px Switzer,Arial,sans-serif}
.luci-template-modal header button{font-size:13px!important}
.luci-project-story{padding-top:0;width:100%}
.luci-brand-index{box-sizing:border-box;width:100%;padding:24px 30px 140px}
@media(max-width:809px){.luci-brand-index{padding:16px 16px 100px}}
.luci-project-story figure{margin:0 auto 55px;display:flex;justify-content:center;align-items:center}
.luci-project-story .luci-project-hero{width:100%;min-height:100dvh;background:#fff}
.luci-project-story .luci-project-hero img,.luci-project-story .luci-project-hero video{width:100%;height:100dvh;max-height:none;object-fit:contain}
.luci-project-story .luci-project-frame{width:80%;max-width:1500px}
.luci-project-story .luci-project-frame:nth-child(2n+1){width:60%;max-width:1100px}
.luci-project-story .luci-project-frame img,.luci-project-story .luci-project-frame video{width:100%;height:auto;max-height:none;object-fit:contain}
.luci-project-credits{display:grid;grid-template-columns:1fr 1fr;gap:50px;padding:70px 8vw 100px}
.luci-project-credits h2{font:32px/1.15 Switzer,Arial,sans-serif;margin:0}.luci-project-credits p{font:16px/1.6 Switzer,Arial,sans-serif}.luci-project-credits button{font-size:14px!important;text-decoration:underline}
@media(max-width:809px){.luci-project-story .luci-project-frame{width:94%}.luci-project-story .luci-project-frame:nth-child(2n+1){width:80%}.luci-project-credits{grid-template-columns:1fr;gap:25px;padding:40px 20px 80px}}

@keyframes luci-project-enter{from{transform:translateY(100dvh)}to{transform:translateY(0)}}
@keyframes luci-project-backdrop{from{background:rgba(255,255,255,0)}to{background:rgba(255,255,255,.96)}}
.luci-template-modal[open]{animation:luci-project-enter .8s cubic-bezier(.22,1,.36,1) both;scroll-behavior:smooth;will-change:transform}
.luci-template-modal[open]::backdrop{animation:luci-project-backdrop .8s ease both}
/* Topo do projeto aberto no mesmo estilo do menu do site: logo à esquerda, X fino à direita, sem pílula */
.luci-template-modal header{top:0;left:0;right:0;transform:none;width:100%;border-radius:0;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none;padding:14px 15px!important;color:#fff;mix-blend-mode:difference;pointer-events:none}
.luci-template-modal header>span{font:500 20px/1 Switzer,Arial,sans-serif;letter-spacing:-.06em;white-space:nowrap;pointer-events:auto}.luci-story-brand-mark{font-size:.36em!important;letter-spacing:0;vertical-align:top;margin-left:.12em;position:relative;top:.05em}
.luci-template-modal header .luci-story-close{position:relative;width:28px;height:28px;background:none;border-radius:0;padding:0;margin-right:-6px;color:inherit;pointer-events:auto;cursor:pointer}
.luci-story-close::before,.luci-story-close::after{content:'';position:absolute;top:50%;left:50%;width:18px;height:1px;background:currentColor;transform:translate(-50%,-50%) rotate(45deg);transition:transform .3s ease}
.luci-story-close::after{transform:translate(-50%,-50%) rotate(-45deg)}
.luci-story-close:hover::before{transform:translate(-50%,-50%) rotate(135deg)}.luci-story-close:hover::after{transform:translate(-50%,-50%) rotate(45deg)}
.luci-project-meta{display:block;font:10px/1.4 "Fragment Mono",monospace;text-transform:uppercase;color:#111;margin:4px 0 14px}
.luci-project-story figure{margin:0 auto 12px}
.luci-project-story .luci-project-film.luci-project-hero{background:#000}
.luci-project-story .luci-project-frame{width:84%;max-width:1600px}
.luci-project-story .luci-project-frame:nth-child(2n+1){width:49%;max-width:1000px}
.luci-project-side-note{position:fixed;bottom:22px;left:20px;z-index:12;max-width:140px;display:flex;flex-direction:column;gap:5px;font:10px/1.4 Switzer,Arial,sans-serif;color:#888;pointer-events:none;mix-blend-mode:difference}
.luci-project-credits{padding-top:90px;padding-bottom:130px;border-top:1px solid #eee;margin:65px 6vw 0;grid-template-columns:1fr 1.4fr;gap:60px}
.luci-project-credits h2{font-size:24px;letter-spacing:-.025em}.luci-project-credits p{font-size:14px;line-height:1.7;color:#666}
@media(max-width:809px){.luci-project-side-note{left:12px;bottom:14px;max-width:110px;font-size:9px}.luci-project-story .luci-project-frame{width:92%}.luci-project-story .luci-project-frame:nth-child(2n+1){width:66%}.luci-project-credits{grid-template-columns:1fr;gap:20px;margin:45px 15px 0;padding:40px 0 90px}}
/* Projeto aberto: texto no topo e imagens em linhas de altura fixa, em tamanho contido */
.luci-template-modal[open]{display:flex;flex-direction:column}
.luci-project-side-note{display:none!important}
.luci-project-credits{order:-1;margin:0 15px;padding:120px 0 60px;border-top:0;border-bottom:1px solid #eee}
.luci-project-story{--h:clamp(240px,40vh,440px);columns:auto!important;display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px;padding:40px 15px 140px;box-sizing:border-box;width:100%;max-width:none!important;margin:0!important}
.luci-project-story figure,.luci-project-story .luci-project-hero,.luci-project-story .luci-project-frame,.luci-project-story .luci-project-frame:nth-child(2n+1){width:auto!important;max-width:100%!important;height:var(--h);min-height:0!important;margin:0!important;display:block;background:#f5f5f5;overflow:hidden}
.luci-project-story .luci-project-film.luci-project-hero{background:#000}
.luci-project-story img,.luci-project-story video,.luci-project-story .luci-project-hero img,.luci-project-story .luci-project-hero video,.luci-project-story .luci-project-frame img,.luci-project-story .luci-project-frame video{height:100%!important;width:auto!important;max-width:100%;max-height:none!important;object-fit:cover;display:block}
@media(max-width:809px){.luci-project-credits{padding:90px 0 40px}.luci-project-story{--h:auto;padding:24px 15px 100px}.luci-project-story figure,.luci-project-story .luci-project-hero,.luci-project-story .luci-project-frame,.luci-project-story .luci-project-frame:nth-child(2n+1){width:100%!important;height:auto}.luci-project-story img,.luci-project-story video,.luci-project-story .luci-project-hero img,.luci-project-story .luci-project-hero video,.luci-project-story .luci-project-frame img,.luci-project-story .luci-project-frame video{width:100%!important;height:auto!important;max-height:70vh!important;object-fit:contain}}
@media(prefers-reduced-motion:reduce){.luci-template-modal[open]{animation:none;scroll-behavior:auto}}
/* Projeto aberto: imagens menores, distribuídas, com número (01, 02…) ao lado */
.luci-project-story{counter-reset:luci-fig}
.luci-project-story>figure{counter-increment:luci-fig;position:relative;background:none!important;overflow:visible!important}
.luci-project-story>figure::before{content:counter(luci-fig,decimal-leading-zero);position:absolute;bottom:0;right:calc(100% + 10px);font:400 12px/1 "Fragment Mono",monospace;color:#111;white-space:nowrap}
@media(min-width:810px){
.luci-project-story{display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:28px;row-gap:96px;align-items:end;padding:72px 40px 160px 64px!important}
.luci-project-story>figure,.luci-project-story>figure.luci-project-hero,.luci-project-story>figure.luci-project-frame,.luci-project-story>figure.luci-project-frame:nth-child(2n+1){height:auto!important;width:fit-content!important;max-width:none!important;min-height:0!important;margin:0!important}
.luci-project-story>figure img,.luci-project-story>figure video,.luci-project-story .luci-project-hero img,.luci-project-story .luci-project-hero video,.luci-project-story .luci-project-frame img,.luci-project-story .luci-project-frame video{width:auto!important;max-width:100%!important;height:auto!important;max-height:62vh!important;object-fit:contain!important}
.luci-template-modal .luci-project-story>figure:nth-child(6n+1){grid-column:2/span 3;align-self:start}
.luci-template-modal .luci-project-story>figure:nth-child(6n+2){grid-column:6/span 2;align-self:start}
.luci-template-modal .luci-project-story>figure:nth-child(6n+3){grid-column:9/span 4;margin-top:180px!important}
.luci-template-modal .luci-project-story>figure:nth-child(6n+4){grid-column:1/span 4}
.luci-template-modal .luci-project-story>figure:nth-child(6n+5){grid-column:6/span 3;margin-top:140px!important}
.luci-template-modal .luci-project-story>figure:nth-child(6n+6){grid-column:10/span 3;align-self:start}
}
@media(max-width:809px){.luci-project-story{padding-left:44px!important}.luci-project-story>figure{margin-bottom:28px!important}}
`
// Ordem de destaque na Work (os demais seguem na ordem atual)
// Projeto Bormam 1920: imagens com IA e catálogo da coleção (começa no trompete)
const BORMAM_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@2e19be9127b9972c47a8308f7d448f50a076d3c1/bormam/"
const BORMAM_ITEMS: [string, string][] = [
    ["01-trompete.jpg", "Bormam 1920 — Selo trompete"],
    ["02-aneis.jpg", "Bormam 1920 — Anéis de esmeralda"],
    ["03-broche.jpg", "Bormam 1920 — Broche geométrico"],
    ["04-catalogo.jpg", "Bormam 1920 — Catálogo"],
    ["05-after-dark.jpg", "Bormam 1920 — After Dark in November"],
    ["06-retrato.jpg", "Bormam 1920 — Retrato com broche"],
    ["07-pulseira.jpg", "Bormam 1920 — Pulseira de diamantes"],
    ["08-resinas.jpg", "Bormam 1920 — Resinas"],
]
const BORMAM_TEXT =
    "Imagens criadas com IA e catálogo da coleção Bormam 1920: joias art déco em cenas noturnas, entre retratos, stills de produto e bastidores da criação."
const BORMAM_ENTRY: WorkEntry = {
    media: BORMAM_ITEMS.map(([file]) => ({
        src: BORMAM_BASE + file,
        poster: "",
        video: false,
    })),
    key: "ai-foto:Bormam 1920",
    title: "Bormam 1920",
    area: "ai-foto",
    description: BORMAM_TEXT,
    src: BORMAM_BASE + BORMAM_ITEMS[0][0],
    poster: "",
    video: false,
    ratio: 0.8,
}

// Projeto Krisna: identidade visual da KRISNA e da The Technique
const KRISNA_BASE =
    "https://raw.githubusercontent.com/lucibellelemos-commits/meustudio/169309ba7b2aaf10381df85f7f46c0c22793f153/krisna/"
const KRISNA_ITEMS: [string, string, number, number][] = [
    ["01-capa.jpg", "Krisna — Capa", 1080, 1350],
    ["02-site.jpg", "Krisna — Site", 1080, 1350],
    ["03-logo-vertical.jpg", "Krisna — Logotipo vertical", 1080, 1350],
    ["04-vitrine.jpg", "Krisna — Showcase", 1080, 1350],
    ["05-the-technique.jpg", "The Technique — Inscrição", 1080, 1350],
    ["06-turma.jpg", "The Technique — Turma", 900, 1350],
]
const KRISNA_TEXT =
    "Identidade visual da KRISNA, maquiadora e hair stylist de beleza editorial, e da The Technique, sua formação presencial de maquiagem. O sistema em preto, branco e cinza com acento lavanda usa as fontes Geist e Geist Mono e se estende ao site da marca."
const KRISNA_ENTRY: WorkEntry = {
    media: KRISNA_ITEMS.map(([file]) => ({
        src: KRISNA_BASE + file,
        poster: "",
        video: false,
    })),
    key: "branding:Krisna",
    title: "Krisna — The Technique",
    area: "branding",
    description: KRISNA_TEXT,
    src: KRISNA_BASE + KRISNA_ITEMS[0][0],
    poster: "",
    video: false,
    ratio: 0.8,
}

// Itaú Personnalité: storyboard da campanha, com o Jeferson Araujo Studio
const ITAU_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@053d13a8f5ad044878b41146ce5b95f6b085f460/itau/"
const ITAU_ITEMS: [string, string, number, number][] = [
    ["itau-01.jpg", "Itaú Personnalité — Cartão personalizável", 1080, 2652],
    ["itau-02.jpg", "Itaú Personnalité — Conta para filhos", 1080, 2652],
    ["itau-03.jpg", "Itaú Personnalité — Cartões", 1080, 2652],
    ["itau-04.jpg", "Itaú Personnalité — Cartão e desenhos", 1080, 2652],
    ["itau-05.jpg", "Itaú Personnalité — Cartão", 1080, 2652],
    ["itau-06.jpg", "Itaú Personnalité — Desenho no cartão", 1080, 2652],
    ["itau-07.jpg", "Itaú Personnalité — Sequência de cartões", 1080, 2652],
]
// ano da campanha: preencher quando confirmado (vazio esconde o ano)
const ITAU_YEAR = "Telão vertical Iguatemi"
const ITAU_TEXT =
    "Storyboard da campanha do Itaú Personnalité para o telão vertical do Iguatemi: a conta com cartão de crédito personalizável e a conta feita para filhos. Criado em parceria com o Jeferson Araujo Studio."
const ITAU_ENTRY: WorkEntry = {
    media: ITAU_ITEMS.map(([file]) => ({
        src: ITAU_BASE + file,
        poster: "",
        video: false,
    })),
    key: "design-grafico:Itau Personnalite",
    title: "Itaú Personnalité — Storyboard",
    area: "design-grafico",
    description: ITAU_TEXT,
    src: ITAU_BASE + ITAU_ITEMS[0][0],
    poster: "",
    video: false,
    ratio: 0.41,
}

// Ajustes de projetos que vêm do Framer: capa e imagens a mais
const WORK_FIXES: Record<string, { cover?: string; add?: string[] }> = {
    "Best Amuse": {
        add: [
            "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@f00eefcbe20d9521c95958d26d5474525e37b28c/bestamuse/best-amuse-painel.jpg",
        ],
    },
    "Easy Diagnostics": {
        cover: "McIh0jmmdqdXusDVSG7CQ367s",
        add: [
            "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@921c6b7112a19d8a9248560fa9ba02516dd2263a/easy/easy-paineis.jpg",
            "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@921c6b7112a19d8a9248560fa9ba02516dd2263a/easy/easy-copos.jpg",
            "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@921c6b7112a19d8a9248560fa9ba02516dd2263a/easy/easy-instagram.jpg",
        ],
    },
}

// Projetos de branding (mockups)
const BRANDING_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@f6e8687520b50aad49a608b73528059886bbe83e/branding/"
const BRANDING_ENTRIES: WorkEntry[] = [
    {
        media: [
            { src: BRANDING_BASE + "skyhour-01.jpg", poster: "", video: false },
            { src: BRANDING_BASE + "skyhour-02.jpg", poster: "", video: false },
        ],
        key: "branding:Sky Hour",
        title: "Sky Hour",
        area: "branding",
        description:
            "Identidade visual do Sky Hour, com o logotipo de círculo e ponto aplicado em cartões de visita com relevo e na presença digital.",
        src: BRANDING_BASE + "skyhour-01.jpg",
        poster: "",
        video: false,
        ratio: 1.78,
    },
    {
        media: [
            { src: BRANDING_BASE + "messa-01.jpg", poster: "", video: false },
            { src: BRANDING_BASE + "messa-02.jpg", poster: "", video: false },
            { src: BRANDING_BASE + "messa-03.jpg", poster: "", video: false },
        ],
        key: "branding:Messa",
        title: "Messa",
        area: "branding",
        description:
            "Identidade visual da Messa, assessoria de redes sociais, produção de conteúdo, branding e anúncios. O sistema de degradês vibrantes se aplica a papelaria, posts e painel.",
        src: BRANDING_BASE + "messa-01.jpg",
        poster: "",
        video: false,
        ratio: 1.78,
    },
    {
        media: [
            { src: BRANDING_BASE + "rafael-01.jpg", poster: "", video: false },
            { src: BRANDING_BASE + "rafael-02.jpg", poster: "", video: false },
        ],
        key: "branding:Dr. Rafael Leonardo",
        title: "Dr. Rafael Leonardo",
        area: "branding",
        description:
            "Identidade visual com assinatura caligráfica para o Dr. Rafael Leonardo, em azul-marinho e dourado, aplicada em papelaria e crachá.",
        src: BRANDING_BASE + "rafael-01.jpg",
        poster: "",
        video: false,
        ratio: 1.78,
    },
    {
        media: [
            { src: BRANDING_BASE + "lys-01.jpg", poster: "", video: false },
            { src: BRANDING_BASE + "lys-02.jpg", poster: "", video: false },
            { src: BRANDING_BASE + "lys-03.jpg", poster: "", video: false },
        ],
        key: "branding:Clínic Lys",
        title: "Clínic Lys",
        area: "branding",
        description:
            "Identidade visual da Clínic Lys, com o monograma LYS em bordô e dourado aplicado em papelaria, pôster e vitrines.",
        src: BRANDING_BASE + "lys-01.jpg",
        poster: "",
        video: false,
        ratio: 1.78,
    },
]

// Índice de branding com motion (abre no lugar das imagens nos projetos de identidade visual)
const BRAND_INDEX_JS =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@00a930cdfde2570a95d5770d0573837511168576/brand/brand-index.js"
const BRAND_INDEX_NAMES = new Set([
    "Krisna — The Technique",
    "Sky Hour",
    "Messa",
    "Dr. Rafael Leonardo",
    "Clínic Lys",
    "Easy Diagnostics",
    "Best Amuse",
])
let brandIndexLoad: Promise<void> | null = null
function loadBrandIndex(): Promise<void> {
    if (typeof window === "undefined") return Promise.reject()
    if ((window as any).LuciBrandIndex) return Promise.resolve()
    if (!brandIndexLoad)
        brandIndexLoad = new Promise((resolve, reject) => {
            const s = document.createElement("script")
            s.src = BRAND_INDEX_JS
            s.async = true
            s.charset = "utf-8"
            s.onload = () => resolve()
            s.onerror = () => {
                brandIndexLoad = null
                reject()
            }
            document.head.appendChild(s)
        })
    return brandIndexLoad
}
function BrandIndexStage({
    name,
    media,
    fallback,
}: {
    name: string
    media: WorkMedia[]
    fallback: React.ReactNode
}) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [failed, setFailed] = React.useState(false)
    React.useEffect(() => {
        let alive = true
        loadBrandIndex()
            .then(() => {
                const api = (window as any).LuciBrandIndex
                if (!alive || !ref.current || !api) return
                if (!api.mount(ref.current, name, media)) setFailed(true)
            })
            .catch(() => alive && setFailed(true))
        return () => {
            alive = false
            ;(window as any).LuciBrandIndex?.destroy()
        }
    }, [name])
    if (failed) return <>{fallback}</>
    return <div className="luci-brand-index" ref={ref} />
}

// Estudo autoral de ilustração (sem afiliação com a Gucci)
const GUCCI_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@dccf7a0a99b2d38fec71ad2278729a288b5fc034/gucci/"
const GUCCI_FILES = [1, 2, 3, 4, 5, 6, 7, 8].map(
    (n) => "gucci-0" + n + ".jpg"
)
const GUCCI_TEXT =
    "Ilustrações técnicas da lingerie com monograma do desfile de Tom Ford para a Gucci em 1997, ao lado de imagens do desfile. Projeto autoral de ilustração, sem afiliação com a Gucci."
const GUCCI_ENTRY: WorkEntry = {
    media: GUCCI_FILES.map((file) => ({
        src: GUCCI_BASE + file,
        poster: "",
        video: false,
    })),
    key: "design-grafico:Gucci 1997",
    title: "Gucci 1997 — Estudo de ilustração",
    area: "ilustracao",
    description: GUCCI_TEXT,
    src: GUCCI_BASE + GUCCI_FILES[0],
    poster: "",
    video: false,
    ratio: 0.8,
}

const SPRINGS_BASE_W =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@274a68ad9e95428f6c0349bb52e3f7f43475cec5/springs/"
const SPRINGS_ENTRY: WorkEntry = {
    media: [
        {
            src: SPRINGS_BASE_W + "springs-natal-filme.mp4",
            poster: SPRINGS_BASE_W + "springs-natal-filme.jpg",
            video: true,
        },
        ...["carro", "piscada", "secador", "estrada-flores", "logo"].map((f) => ({
            src: SPRINGS_BASE_W + "springs-" + f + ".jpg",
            poster: "",
            video: false,
        })),
    ],
    key: "motion:Springs Natal",
    title: "Springs — Natal",
    area: "ilustracao",
    description:
        "Ilustração e animação da campanha de Natal da Springs. Em traço desenhado à mão, um conversível atravessa a neve levando a árvore, os presentes e o secador “Too hot to hide”, até a estrada virar um campo de flores e o filme fechar no logo da marca.",
    src: SPRINGS_BASE_W + "springs-natal-filme.mp4",
    poster: SPRINGS_BASE_W + "springs-natal-filme.jpg",
    video: true,
    ratio: 1.78,
}

const WORK_PRIORITY = [
    "Harper’s Bazaar — Retoque 3D",
    "Springs — Natal",
    "Porsche × Louis Vuitton",
    "Krisna — The Technique",
    "Itaú Personnalité — Storyboard",
    "Kleber Matheus Studio — Index Conectada",
    "Itaú — Rock in Rio",
    "Bormam 1920",
    "Gucci 1997 — Estudo de ilustração",
    "Moda — Estudos de motion",
    "Harper’s Bazaar — Imagens e tipografia",
    "Achei Primeiro — Stills de produto",
]

// Arrastar a imagem do card pra cima, até um limite, revelando o + e as infos
const liftMax = () => Math.min(76, Math.max(48, window.innerWidth * 0.048))
function liftStart(e: React.PointerEvent<HTMLElement>) {
    if (e.button !== 0 || e.pointerType === "touch") return
    const el = e.currentTarget
    const card = el.closest(".luci-template-card") as HTMLElement | null
    if (!card || el.closest('[data-view="list"]')) return
    const max = liftMax()
    const start = parseFloat(card.style.getPropertyValue("--y")) || 0
    const y0 = e.clientY
    let moved = false
    let y = -start
    card.classList.add("is-dragging")
    const move = (ev: PointerEvent) => {
        const dy = y0 - ev.clientY - start
        if (Math.abs(y0 - ev.clientY) > 4) moved = true
        let v = Math.max(0, dy)
        if (v > max) v = max + Math.min(10, (v - max) * 0.2)
        y = v
        card.style.setProperty("--y", -v + "px")
        card.style.setProperty("--p", String(Math.min(1, v / max)))
    }
    const up = () => {
        window.removeEventListener("pointermove", move)
        window.removeEventListener("pointerup", up)
        window.removeEventListener("pointercancel", up)
        card.classList.remove("is-dragging")
        if (moved) el.dataset.dragged = "1"
        if (y > max * 0.45) {
            card.classList.add("is-open")
            card.style.setProperty("--y", -max + "px")
            card.style.setProperty("--p", "1")
        } else liftReset(card)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", up)
}
function liftReset(target: HTMLElement | React.SyntheticEvent<HTMLElement>) {
    const card = (
        "currentTarget" in target ? target.currentTarget : target
    ) as HTMLElement
    if (card.classList.contains("is-dragging")) return
    card.classList.remove("is-open")
    card.style.setProperty("--y", "0px")
    card.style.setProperty("--p", "0")
}
const wasDragged = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget
    if (el.dataset.dragged) {
        delete el.dataset.dragged
        return true
    }
    return false
}

function WorkTemplate() {
    const [entries, setEntries] = React.useState<WorkEntry[]>([])
    const [area, setArea] = React.useState("all")
    const [view, setView] = React.useState("grid")
    const [columns, setColumns] = React.useState(4)
    React.useEffect(() => {
        const resize = () => setColumns(innerWidth <= 809 ? 2 : 4)
        resize()
        window.addEventListener("resize", resize)
        return () => window.removeEventListener("resize", resize)
    }, [])
    const [opened, setOpened] = React.useState<WorkEntry | null>(null)
    const modal = React.useRef<HTMLDialogElement>(null)
    React.useEffect(() => {
        let signature = ""
        const collect = () => {
            const found: WorkEntry[] = []
            const keys = new Set<string>()
            document
                .querySelectorAll<HTMLElement>(
                    "[data-luci-work-area] .luci-project-info"
                )
                .forEach((row) => {
                    const project = row.parentElement
                    const parent = row.closest("[data-luci-work-area]")
                    if (
                        !project ||
                        !parent ||
                        project.closest("[data-lci-work-hidden]")
                    )
                        return
                    const scope =
                        project.querySelector(
                            "[data-luci-work-media-card]:not([data-luci-work-secondary]):not([data-lci-work-hidden])"
                        ) ||
                        project.querySelector("figure") ||
                        project
                    const video = scope.querySelector<HTMLVideoElement>("video")
                    const image = scope.querySelector<HTMLImageElement>("img")
                    const src =
                        video?.getAttribute("src") ||
                        image?.getAttribute("src") ||
                        ""
                    if (!src) return
                    const title =
                        row.querySelector("span")?.textContent?.trim() ||
                        "Projeto"
                    const id =
                        parent.getAttribute("data-luci-work-area") || "branding"
                    const key = id + ":" + title
                    if (keys.has(key)) return
                    keys.add(key)
                    const seenMedia = new Set<string>()
                    const media: WorkMedia[] = Array.from(
                        project.querySelectorAll<
                            HTMLImageElement | HTMLVideoElement
                        >("img,video")
                    )
                        .map((node) => ({
                            src: node.getAttribute("src") || "",
                            poster:
                                node instanceof HTMLVideoElement
                                    ? node.poster
                                    : "",
                            video: node instanceof HTMLVideoElement,
                        }))
                        .filter((m) => {
                            if (!m.src || seenMedia.has(m.src)) return false
                            seenMedia.add(m.src)
                            return true
                        })
                    found.push({
                        media,
                        key,
                        title,
                        area: id,
                        description: fixText(
                            row.querySelector("dialog p")?.textContent || ""
                        ),
                        src,
                        poster: video?.poster || "",
                        video: !!video,
                        ratio:
                            Number(image?.getAttribute("width")) /
                                Number(image?.getAttribute("height")) || 1,
                    })
                })
            if (!keys.has(BORMAM_ENTRY.key)) found.push(BORMAM_ENTRY)
            if (!keys.has(KRISNA_ENTRY.key)) found.push(KRISNA_ENTRY)
            if (!keys.has(ITAU_ENTRY.key)) found.push(ITAU_ENTRY)
            if (!keys.has(GUCCI_ENTRY.key)) found.push(GUCCI_ENTRY)
            if (!keys.has(SPRINGS_ENTRY.key)) found.push(SPRINGS_ENTRY)
            BRANDING_ENTRIES.forEach((e) => {
                if (!keys.has(e.key)) found.push(e)
            })
            // ajustes por projeto: capa escolhida e imagens extras
            found.forEach((e) => {
                // projetos do lote novo: usa todas as mídias (a página só
                // mostra 3 por vez, então a coleta via tela vinha incompleta)
                const batch = Object.values(WORK_BATCH_MEDIA as any)
                    .flat()
                    .find((g: any) => g.title === e.title) as any
                if (batch && batch.media.length > e.media.length) {
                    e.media = batch.media.map((m: any) => ({
                        src: m.src,
                        poster: m.poster || "",
                        video: !m.image && /\.mp4/.test(m.src),
                    }))
                    const c = e.media[0]
                    e.src = c.src
                    e.poster = c.poster
                    e.video = c.video
                }
                const fix = WORK_FIXES[e.title]
                if (!fix) return
                if (fix.add) {
                    const have = new Set(e.media.map((m) => m.src))
                    fix.add.forEach((src) => {
                        if (!have.has(src))
                            e.media.push({ src, poster: "", video: false })
                    })
                }
                if (fix.cover) {
                    const i = e.media.findIndex((m) => m.src.includes(fix.cover!))
                    if (i > 0) e.media.unshift(e.media.splice(i, 1)[0])
                    const c = e.media[0]
                    if (c && c.src.includes(fix.cover)) {
                        e.src = c.src
                        e.poster = c.poster
                        e.video = c.video
                    }
                }
            })
            const next = JSON.stringify(found)
            if (next !== signature) {
                signature = next
                setEntries(found)
            }
        }
        collect()
        const observer = new LuciObserver(collect)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => observer.disconnect()
    }, [])
    React.useEffect(() => {
        if (opened) {
            if (!modal.current?.open) modal.current?.showModal()
            if (modal.current) modal.current.scrollTop = 0
            const old = document.body.style.overflow
            document.body.style.overflow = "hidden"
            return () => {
                document.body.style.overflow = old
            }
        }
    }, [opened])
    const label =
        area === "all"
            ? "Work"
            : AREA_DATA.find(([id]) => id === area)?.[1] || "Work"
    const rank = (e: WorkEntry) => {
        const i = WORK_PRIORITY.indexOf(e.title)
        return i < 0 ? WORK_PRIORITY.length : i
    }
    const items = entries
        .filter((e) => area === "all" || e.area === area)
        .map((e, i) => ({ e, i }))
        .sort((a, b) => rank(a.e) - rank(b.e) || a.i - b.i)
        .map(({ e }) => e)
        // nunca dois vídeos seguidos (nem lado a lado na grade): puxa a
        // próxima imagem da fila, mantendo a ordem o máximo possível
        .reduce(
            (acc, _e, _i, arr) => {
                if (acc.done) return acc
                const pool = arr.slice()
                const out: WorkEntry[] = []
                while (pool.length) {
                    const prev = out[out.length - 1]
                    let k = 0
                    if (prev?.video && pool[0].video) {
                        const j = pool.findIndex((x) => !x.video)
                        if (j > 0) k = j
                    }
                    out.push(pool.splice(k, 1)[0])
                }
                // sobrou vídeo colado no fim? encaixa entre duas imagens
                for (let guard = 0; guard < out.length; guard++) {
                    const v = out.findIndex(
                        (x, i) => i > 0 && x.video && out[i - 1].video
                    )
                    if (v < 0) break
                    const slot = out.findIndex(
                        (x, i) =>
                            i > 0 &&
                            !x.video &&
                            !out[i - 1].video &&
                            Math.abs(i - v) > 1
                    )
                    if (slot < 0) break
                    const [mv] = out.splice(v, 1)
                    out.splice(slot > v ? slot - 1 : slot, 0, mv)
                }
                return { done: true, list: out }
            },
            { done: false, list: [] as WorkEntry[] }
        ).list
    const close = () => {
        modal.current?.close()
        setOpened(null)
    }
    const coverOf = (entry: WorkEntry) =>
        !entry.video
            ? entry.src
            : entry.poster ||
              entry.media.find((m) => !m.video && m.src)?.src ||
              ""
    const areaName = (id: string) =>
        AREA_DATA.find(([a]) => a === id)?.[1] || ""
    const row = (entry: WorkEntry) => (
        <button
            className="luci-cvb-row"
            key={entry.key}
            onClick={() => setOpened(entry)}
        >
            <img
                src={coverOf(entry)}
                alt=""
                loading="lazy"
                draggable={false}
                style={coverOf(entry) ? undefined : { visibility: "hidden" }}
            />
            <span>
                {entry.title}
                <small>{areaName(entry.area)}</small>
            </span>
        </button>
    )
    const card = (entry: WorkEntry, i: number) => {
        const n = i + 1
        return (
        <article
            className="luci-template-card"
            key={entry.key}
        >
            <button
                className="luci-template-image"
                aria-label={"Ampliar " + entry.title}
                onClick={() => setOpened(entry)}
            >
                {/* capa estática: imagem de capa, ou o 1º quadro parado do vídeo */}
                {coverOf(entry) ? (
                    <img
                        src={coverOf(entry)}
                        alt={entry.title}
                        loading="lazy"
                        draggable={false}
                    />
                ) : (
                    <video
                        src={entry.src.split("#")[0] + "#t=0.1"}
                        muted
                        playsInline
                        preload="metadata"
                        draggable={false}
                    />
                )}
            </button>
            <button
                className="luci-template-hover"
                aria-label={"Ver projeto " + entry.title}
                onClick={() => setOpened(entry)}
            />
            <div className="luci-template-caption luci-cvb-cap">
                <button onClick={() => setOpened(entry)}>{entry.title}</button>
                <span className="luci-cvb-area">{areaName(entry.area)}</span>
            </div>
        </article>
        )
    }
    return (
        <section className="luci-template luci-cvb">
            <style>{WORK_TEMPLATE_CSS + CVB_WORK_CSS}</style>
            <aside className="luci-cvb-side">
                <h1>
                    <span>
                        Work
                        <sup>
                            <CountUp value={items.length} />
                        </sup>
                    </span>
                </h1>
                <div className="luci-cvb-bar">
                    <div className="luci-cvb-filtro">
                        <span>Filtro</span>
                        {area !== "all" && (
                            <button
                                className="luci-cvb-clear"
                                onClick={() => setArea("all")}
                            >
                                × Limpar
                            </button>
                        )}
                    </div>
                    <div className="luci-cvb-views">
                        <button
                            aria-label="Ver em grade"
                            aria-pressed={view === "grid"}
                            onClick={() => setView("grid")}
                        >
                            <svg width="20" height="20" viewBox="0 0 22 22" fill="currentColor" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                                <rect x="2" y="2" width="7" height="7" />
                                <rect x="13" y="2" width="7" height="7" />
                                <rect x="2" y="13" width="7" height="7" />
                                <rect x="13" y="13" width="7" height="7" />
                            </svg>
                        </button>
                        <button
                            aria-label="Ver em lista"
                            aria-pressed={view === "list"}
                            onClick={() => setView("list")}
                        >
                            <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                                <line x1="2" y1="4" x2="20" y2="4" />
                                <line x1="2" y1="11" x2="20" y2="11" />
                                <line x1="2" y1="18" x2="20" y2="18" />
                            </svg>
                        </button>
                    </div>
                </div>
                <nav
                    className="luci-cvb-filters"
                    aria-label="Filtrar projetos por tema"
                >
                    {AREA_DATA.filter(([id]) =>
                        entries.some((e) => e.area === id)
                    ).map(([id, name]) => (
                        <button
                            key={id}
                            className={area === id ? "is-on" : ""}
                            aria-pressed={area === id}
                            onClick={() => setArea(area === id ? "all" : id)}
                        >
                            {name}
                            <sup>
                                {
                                    entries.filter((e) => e.area === id)
                                        .length
                                }
                            </sup>
                        </button>
                    ))}
                </nav>
            </aside>
            {view === "grid" ? (
                <div
                    className="luci-template-gallery luci-cvb-grid"
                    data-view="cvb"
                >
                    {items.map(card)}
                </div>
            ) : (
                <div className="luci-cvb-list" data-view="list">
                    {items.map(row)}
                </div>
            )}
            <dialog
                className="luci-template-modal"
                ref={modal}
                onCancel={() => setOpened(null)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        const r = event.currentTarget.getBoundingClientRect()
                        if (
                            event.clientX < r.left ||
                            event.clientX > r.right ||
                            event.clientY < r.top ||
                            event.clientY > r.bottom
                        )
                            close()
                    }
                }}
            >
                {opened && (
                    <>
                        <header>
                            <span>
                                LUCI Studio
                                <span className="luci-story-brand-mark">
                                    ®
                                </span>
                            </span>
                            <button
                                className="luci-story-close"
                                aria-label="Fechar projeto"
                                onClick={close}
                            />
                        </header>
                        <div className="luci-project-side-note">
                            <span>{opened.title}</span>
                            <span>
                                {
                                    AREA_DATA.find(
                                        ([id]) => id === opened.area
                                    )?.[1]
                                }
                            </span>
                        </div>
                        {(() => {
                            const story = (
                            <div className="luci-project-story">
                                {(opened.media.length
                                    ? opened.media
                                    : [opened]
                                ).map((media, index) => (
                                    <figure
                                        key={media.src}
                                        className={
                                            (index === 0
                                                ? "luci-project-hero"
                                                : "luci-project-frame") +
                                            (media.video
                                                ? " luci-project-film"
                                                : "")
                                        }
                                    >
                                        {media.video ? (
                                            <video
                                                src={media.src}
                                                poster={media.poster}
                                                muted
                                                data-luci-autoplay=""
                                                loop
                                                playsInline
                                                controls={false}
                                                preload="metadata"
                                            />
                                        ) : (
                                            <img
                                                src={media.src}
                                                alt={
                                                    opened.title +
                                                    " — " +
                                                    (index + 1)
                                                }
                                                loading={
                                                    index === 0 ? "eager" : "lazy"
                                                }
                                            />
                                        )}
                                    </figure>
                                ))}
                            </div>
                            )
                            // todos os projetos de branding abrem no mesmo índice
                            return BRAND_INDEX_NAMES.has(opened.title) ||
                                opened.area === "branding" ? (
                                <BrandIndexStage
                                    key={opened.title}
                                    name={opened.title}
                                    media={opened.media}
                                    fallback={story}
                                />
                            ) : (
                                story
                            )
                        })()}
                        <section className="luci-project-credits">
                            <h2>{opened.title}</h2>
                            <span className="luci-project-area">
                                {areaName(opened.area)}
                            </span>
                            <div>
                                {(() => {
                                    // A descrição vem no formato "Título — , — Categoria — , — Ano — Texto"
                                    const parts = (opened.description || "")
                                        .split(" — ")
                                        .map((s) => s.trim())
                                        .filter((s) => s && s !== ",")
                                    const text = parts.reduce(
                                        (a, b) => (b.length > a.length ? b : a),
                                        ""
                                    )
                                    const meta = parts.filter(
                                        (s) => s !== text && s !== opened.title
                                    )
                                    return (
                                        <>
                                            {meta.length > 0 && (
                                                <span className="luci-project-meta">
                                                    {meta.join(" · ")}
                                                </span>
                                            )}
                                            <p>{text}</p>
                                        </>
                                    )
                                })()}
                                <button onClick={close}>
                                    Voltar para Work
                                </button>
                            </div>
                        </section>
                    </>
                )}
            </dialog>
        </section>
    )
}

function WorkFilters({ style }: { style?: React.CSSProperties }) {
    const [selected, setSelected] = React.useState("branding")
    React.useEffect(() => {
        const sync = () => {
            const hash = window.location.hash.slice(1)
            if (AREA_DATA.some(([id]) => id === hash)) setSelected(hash)
        }
        sync()
        window.addEventListener("hashchange", sync)
        window.addEventListener("popstate", sync)
        return () => {
            window.removeEventListener("hashchange", sync)
            window.removeEventListener("popstate", sync)
        }
    }, [])
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "/work") return
        const tagged = new Set<HTMLElement>()
        const roots = new Set<HTMLElement>()
        const mediaTags = new Set<HTMLElement>()
        const apply = () => {
            if (window.location.pathname.replace(/\/$/, "") !== "/work") return
            document
                .querySelectorAll<HTMLElement>(
                    'main [data-framer-name="Section Projects"]'
                )
                .forEach((container) => {
                    const main = container.closest<HTMLElement>("main")
                    if (main) {
                        main.setAttribute("data-luci-work-root", "")
                        document.body.setAttribute("data-luci-work-page", "")
                        roots.add(main)
                    }
                    container
                        .querySelectorAll<HTMLElement>(
                            '[data-framer-name^="Project Item "]'
                        )
                        .forEach((card) => {
                            if (
                                card.parentElement?.closest(
                                    '[data-framer-name^="Project Item "]'
                                )
                            )
                                return
                            const gallery = card.parentElement
                            if (gallery) {
                                gallery.setAttribute(
                                    "data-luci-work-media-gallery",
                                    ""
                                )
                                mediaTags.add(gallery)
                            }
                            card.setAttribute("data-luci-work-media-card", "")
                            mediaTags.add(card)
                            const siblings = gallery
                                ? Array.from(gallery.children).filter((e) =>
                                      e.hasAttribute("data-framer-name")
                                  )
                                : []
                            const i = siblings.indexOf(card)
                            card.style.setProperty(
                                "--luci-work-width",
                                i % 3 === 1 ? "100%" : "66%"
                            )
                            gallery?.parentElement?.style.setProperty(
                                "gap",
                                "18px"
                            )
                            const image = card.querySelector("img")
                            const w = Number(image?.getAttribute("width")),
                                h = Number(image?.getAttribute("height"))
                            if (w && h)
                                card.style.setProperty(
                                    "--luci-work-aspect",
                                    String(w / h)
                                )
                            if (w && h)
                                card.style.setProperty(
                                    "--luci-work-ratio",
                                    w + "/" + h
                                )
                        })
                    container
                        .querySelectorAll<HTMLElement>(
                            "[data-luci-work-media-gallery]"
                        )
                        .forEach((gallery) => {
                            const cards = Array.from(gallery.children).filter(
                                (e) =>
                                    e.hasAttribute(
                                        "data-luci-work-media-card"
                                    ) && !e.hasAttribute("data-lci-work-hidden")
                            )
                            cards.forEach((card, i) =>
                                card.toggleAttribute(
                                    "data-luci-work-secondary",
                                    i > 0
                                )
                            )
                            const project = gallery.parentElement
                            if (!project) return
                            const scope =
                                gallery.closest(
                                    '[data-framer-name="Project Container"]'
                                )?.parentElement || project
                            const title = scope.querySelector(
                                '[data-framer-name="Sticky Area"]'
                            )
                            const paragraphs = Array.from(
                                title?.querySelectorAll("p") || []
                            )
                                .map((p) => p.textContent?.trim() || "")
                                .filter(Boolean)
                            installWorkDetails(
                                project,
                                paragraphs[0] || "Projeto",
                                paragraphs.join(" — ")
                            )
                        })
                    container
                        .querySelectorAll<HTMLElement>(
                            ".luci-work-batch article, .luci-new-motion"
                        )
                        .forEach((project) => {
                            installWorkDetails(
                                project,
                                project.querySelector("h3")?.textContent ||
                                    "Projeto",
                                project.querySelector("p")?.textContent || ""
                            )
                        })
                    let area = ""
                    Array.from(container.children).forEach((node) => {
                        const item = node as HTMLElement
                        const heading =
                            item.querySelector<HTMLElement>(".lci-area")
                        if (heading) area = heading.id
                        if (!area || item.querySelector(".lci-b")) return
                        item.setAttribute("data-luci-work-area", area)
                        tagged.add(item)
                        if (area !== selected)
                            item.setAttribute(
                                "data-luci-work-filter-hidden",
                                ""
                            )
                        else
                            item.removeAttribute("data-luci-work-filter-hidden")
                    })
                })
        }
        apply()
        const observer = new LuciObserver(apply)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
            observer.disconnect()
            document
                .querySelectorAll(".luci-project-info")
                .forEach((e) => e.remove())
            document
                .querySelectorAll("[data-luci-work-secondary]")
                .forEach((e) => e.removeAttribute("data-luci-work-secondary"))
            tagged.forEach((item) => {
                item.removeAttribute("data-luci-work-area")
                item.removeAttribute("data-luci-work-filter-hidden")
            })
            roots.forEach((root) => root.removeAttribute("data-luci-work-root"))
            document.body.removeAttribute("data-luci-work-page")
            mediaTags.forEach((item) => {
                item.removeAttribute("data-luci-work-media-gallery")
                item.removeAttribute("data-luci-work-media-card")
                item.style.removeProperty("--luci-work-width")
                item.style.removeProperty("--luci-work-ratio")
                item.style.removeProperty("--luci-work-aspect")
                if (item.hasAttribute("data-framer-name"))
                    item.parentElement?.parentElement?.style.removeProperty(
                        "gap"
                    )
            })
        }
    }, [selected])

    React.useEffect(() => {
        let frame = 0
        const update = () => {
            const rows = Array.from(
                document.querySelectorAll<HTMLElement>(".luci-project-info")
            )
            let visibleIndex = 0
            let closest: HTMLElement | null = null,
                distance = Infinity
            rows.forEach((row) => {
                const rect = row.parentElement?.getBoundingClientRect()
                if (!rect || !rect.width || !rect.height) return
                const index = visibleIndex++
                const project = row.parentElement as HTMLElement
                project.setAttribute(
                    "data-luci-project-number",
                    String(index + 1)
                )
                project.setAttribute(
                    "data-luci-project-side",
                    index % 2 === 0 ? "left" : "right"
                )
                project.style.setProperty("--luci-project-width", "100%")
                row.setAttribute("data-number", "(" + (index + 1) + ")")
                const d = Math.abs(
                    (rect.top + rect.bottom) / 2 - window.innerHeight / 2
                )
                if (d < distance) {
                    distance = d
                    closest = row
                }
            })
            rows.forEach((row) => {
                row.toggleAttribute("data-luci-details-active", row === closest)
                const project = row.parentElement as HTMLElement
                const rect = project.getBoundingClientRect()
                if (!rect.width || !rect.height) return
                const separation = Math.abs(
                    (rect.top + rect.bottom) / 2 - window.innerHeight / 2
                )
                const scale =
                    0.48 +
                    0.52 *
                        Math.max(
                            0,
                            1 - separation / (window.innerHeight * 0.62)
                        )
                project.style.setProperty("--luci-focus-scale", String(scale))
                project.style.setProperty(
                    "--luci-number-inset",
                    ((1 - scale) * rect.width) / 2 - 34 + "px"
                )
                project.style.setProperty(
                    "--luci-number-bottom",
                    ((1 - scale) * rect.height) / 2 + "px"
                )
            })
        }
        const schedule = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(update)
        }
        window.addEventListener("scroll", schedule, { passive: true })
        window.addEventListener("resize", schedule)
        const observer = new LuciObserver(schedule)
        observer.observe(document.body, { childList: true, subtree: true })
        schedule()
        return () => {
            cancelAnimationFrame(frame)
            observer.disconnect()
            window.removeEventListener("scroll", schedule)
            window.removeEventListener("resize", schedule)
        }
    }, [selected])
    const select = (id: string) => {
        setSelected(id)
        window.history.replaceState(window.history.state, "", "#" + id)
    }
    return (
        <header className="lci-work-intro" style={{ ...style, height: "auto" }}>
            <style>{WORK_CSS}</style>
            <WorkSelection />
            <WorkTemplate />
        </header>
    )
}
export function withWorkIntro(Component): ComponentType {
    return (props: any) => <WorkFilters style={props.style} />
}

const areaOverride =
    (index: number) =>
    (Component): ComponentType =>
    (props: any) => {
        const [id, name, description] = AREA_DATA[index]
        return (
            <section
                id={id}
                className="lci-area"
                style={{ ...props.style, height: "auto" }}
            >
                <style>{WORK_CSS}</style>
                <h2>{name}</h2>
                <p>{description}</p>
                {id === "motion" && <UnniStickerMotion />}
                {<NewWorkBatch area={id} />}
            </section>
        )
    }
export function withBrandingSection(Component): ComponentType {
    return areaOverride(0)(Component)
}
export function withAIVideoSection(Component): ComponentType {
    return areaOverride(1)(Component)
}
export function withAIPhotoSection(Component): ComponentType {
    return areaOverride(2)(Component)
}
export function withMotionSection(Component): ComponentType {
    return areaOverride(3)(Component)
}
export function withGraphicSection(Component): ComponentType {
    return areaOverride(4)(Component)
}

// Sequências de cortes secos com imagens do mesmo projeto.
const STOP_MOTION_PROJECTS = [
    {
        page: "work",
        caption: "EMA_01.JPG",
        label: "Ema Studio — ecobag e camiseta",
        frames: [
            "https://framerusercontent.com/images/BxvVorZsvqzahLF9d9hKqUfv4kk.jpg?width=1600&height=2000",
            "https://framerusercontent.com/images/QMZ1D47VAFaK6tzCNiOD7u3F41Q.jpg?width=2400&height=2400",
        ],
        hide: ["EMA_02.JPG"],
    },
    {
        page: "work",
        caption: "Esmebras — Anéis e pedra azul",
        label: "Esmebras — composição e detalhe de joias",
        frames: [
            "https://framerusercontent.com/images/IeuYbmzZB9rgzZL5iQFwwt9dLw.png?width=1122&height=1402",
            "https://framerusercontent.com/images/kjcFUTbSCB31sqlwpMq6bIXxVs.png?width=1122&height=1402",
        ],
        hide: ["Macro de pedra verde"],
    },
    {
        page: "playground",
        caption: "Mescla",
        label: "Mescla — identidade e aplicações",
        frames: [
            "https://framerusercontent.com/images/NqBRyHfSbHfgyQRWg1BhtAbifag.jpg?width=2400&height=1350",
            "https://framerusercontent.com/images/5PJl3Wwms8BDaw2h9HCe4kKB7w.jpg?width=2400&height=1350",
            "https://framerusercontent.com/images/AAwzGZ7K8vcbFw2NKOsDxEW7KT0.jpg?width=2400&height=1350",
        ],
        hide: [],
    },
]
function PortfolioStopMotion() {
    React.useEffect(() => {
        const page = window.location.pathname.replace(/\/$/, "").slice(1)
        const configs = STOP_MOTION_PROJECTS.filter(
            (config) => config.page === page
        )
        if (
            !configs.length ||
            document.body.hasAttribute("data-lci-stop-owner")
        )
            return
        document.body.setAttribute("data-lci-stop-owner", "")
        const originals = new Map<
            HTMLImageElement,
            { src: string; srcset: string | null; alt: string }
        >()
        const items = new Map<
            HTMLImageElement,
            { config: (typeof configs)[number]; index: number }
        >()
        const findCard = (paragraph: Element) => {
            let card = paragraph.parentElement
            while (card && !card.querySelector("img")) card = card.parentElement
            return card
        }
        const apply = () => {
            const paragraphs = Array.from(document.querySelectorAll("p"))
            configs.forEach((config) => {
                paragraphs
                    .filter((p) => p.textContent?.trim() === config.caption)
                    .forEach((p) => {
                        const card = findCard(p)
                        const image = card?.querySelector("img")
                        if (!image || items.has(image)) return
                        originals.set(image, {
                            src: image.src,
                            srcset: image.getAttribute("srcset"),
                            alt: image.alt,
                        })
                        items.set(image, { config, index: 0 })
                        image.removeAttribute("srcset")
                        image.src = config.frames[0]
                        image.alt = config.label
                        image.setAttribute("data-lci-stop-motion", config.label)
                        config.frames.forEach((src) => {
                            const preload = new Image()
                            preload.src = src
                        })
                    })
                paragraphs
                    .filter((p) =>
                        config.hide.includes(p.textContent?.trim() || "")
                    )
                    .forEach((p) => {
                        const card = findCard(p)
                        card?.parentElement?.setAttribute(
                            "data-lci-stop-omitted",
                            ""
                        )
                    })
            })
        }
        apply()
        const observer = new LuciObserver(apply)
        observer.observe(document.body, { childList: true, subtree: true })
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
        const timer = window.setInterval(() => {
            if (reduced.matches || document.hidden) return
            items.forEach((state, image) => {
                const rect = image.getBoundingClientRect()
                if (rect.bottom <= 0 || rect.top >= window.innerHeight) return
                state.index = (state.index + 1) % state.config.frames.length
                image.src = state.config.frames[state.index]
            })
        }, 1000)
        return () => {
            observer.disconnect()
            window.clearInterval(timer)
            originals.forEach((original, image) => {
                image.src = original.src
                if (original.srcset)
                    image.setAttribute("srcset", original.srcset)
                image.alt = original.alt
                image.removeAttribute("data-lci-stop-motion")
            })
            document
                .querySelectorAll("[data-lci-stop-omitted]")
                .forEach((item) =>
                    item.removeAttribute("data-lci-stop-omitted")
                )
            document.body.removeAttribute("data-lci-stop-owner")
        }
    }, [])
    return <style>{"[data-lci-stop-omitted]{display:none!important}"}</style>
}

// Seleção revisada: frames recusados e proporções variadas apenas na home.
const REJECTED_CAPTIONS = new Set([
    "Vision — Filme de produto",
    "Vision — Caimento do tecido",
    "Vision — Detalhe do cetim",
    "UltraSoft — Fibras e volume",
    "UltraSoft — Toalhas",
    "ORB_01.JPG",
    "ORB_03.JPG",
    "ORB_05.JPG",
    "BTH_01.JPG",
    "BTH_02.JPG",
    "IA — Cena do filme",
    "SPFW — 30 anos",
    "BVLGARI — Retrato ilustrado",
    "Google — Imagem em movimento",
])
const REJECTED_ASSETS = [
    "fHxqHY2apKOsCNRMtxJAqL3xL2I.png",
    "EPCKz3RaZ0XELyP7lfgrT7ySLo.png",
    "newqvV14y5LReRO6HlabOKfEpPg.png",
    "1HsL0okefSZrFEVhZNNkaldRHg.png",
    "64vAqRCnOGKEZ57grcuMV69e0.jpg",
    "jOlFe1U6F2t8oFM14tEKU2rfGXA.jpg",
    "4nWSF14gIepIUNEB1wW630DCx4w.jpg",
    "N3VBDDMjTNS3XkVzE9G5MBGPQ.jpg",
    "YxJXAuuNnHmjwHB3r92VRivxpc.jpg",
]
const HOME_RHYTHM_CSS = `
[data-luci-rejected]{display:none!important}
[data-luci-home-card]{width:100%!important;align-self:start!important;justify-self:start!important;min-width:0!important}
[data-luci-home-card] [data-framer-name="Content Wrapper"]{aspect-ratio:var(--luci-card-ratio,1)!important;height:auto!important;min-height:0!important}
[data-luci-home-gallery]{column-gap:20px!important;row-gap:24px!important}
[data-luci-home-gallery="unni"]{grid-template-columns:repeat(3,minmax(0,1fr))!important}
@media(max-width:809px){[data-luci-home-gallery]{column-gap:10px!important;row-gap:20px!important}}
`
function PortfolioCuration() {
    React.useEffect(() => {
        if (document.body.hasAttribute("data-luci-curation-owner")) return
        document.body.setAttribute("data-luci-curation-owner", "")
        const isHome = window.location.pathname.replace(/\/$/, "") === ""
        const apply = () => {
            if ((window.location.pathname.replace(/\/$/, "") === "") !== isHome)
                return
            const roots = Array.from(
                document.querySelectorAll('[data-framer-name^="Project Item "]')
            ).filter(
                (item) =>
                    !item.parentElement?.closest(
                        '[data-framer-name^="Project Item "]'
                    )
            ) as HTMLElement[]
            const galleries = new Map<HTMLElement, HTMLElement[]>()
            roots.forEach((item) => {
                const captions = Array.from(item.querySelectorAll("p")).map(
                    (p) => p.textContent?.trim() || ""
                )
                const rejected =
                    (isHome &&
                        (captions.includes("Unni — Camisetas C.01") ||
                            (!captions.some(Boolean) &&
                                !item.querySelector("img,video")))) ||
                    captions.some((caption) =>
                        REJECTED_CAPTIONS.has(caption)
                    ) ||
                    Array.from(item.querySelectorAll("img")).some((image) =>
                        REJECTED_ASSETS.some((asset) =>
                            image.src.includes(asset)
                        )
                    )
                if (rejected) item.setAttribute("data-luci-rejected", "")
                if (
                    !isHome ||
                    rejected ||
                    !item.querySelector('[data-framer-name="Content Wrapper"]')
                )
                    return
                const gallery = item.parentElement
                if (!gallery) return
                gallery.setAttribute(
                    "data-luci-home-gallery",
                    captions.some((caption) => caption.startsWith("Unni"))
                        ? "unni"
                        : "regular"
                )
                if (!galleries.has(gallery)) galleries.set(gallery, [])
                galleries.get(gallery)!.push(item)
            })
            if (isHome)
                galleries.forEach((items) => {
                    const profiles = [
                        ["4 / 5", "100%"],
                        ["1", "100%"],
                        ["3 / 4", "100%"],
                        ["4 / 3", "100%"],
                        ["1", "100%"],
                    ]
                    items.forEach((item, index) => {
                        const [profileRatio, width] =
                            profiles[index % profiles.length]
                        const isBottehArt =
                            item.textContent?.includes("Botteh + Bravio")
                        const ratio = isBottehArt ? "4 / 5" : profileRatio
                        item.setAttribute(
                            "data-luci-home-card",
                            width === "88%" ? "small" : "regular"
                        )
                        item.style.setProperty("--luci-card-ratio", ratio)
                        item.style.setProperty("--luci-card-width", width)
                    })
                })
        }
        apply()
        const observer = new LuciObserver(apply)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
            observer.disconnect()
            document
                .querySelectorAll("[data-luci-rejected]")
                .forEach((item) => item.removeAttribute("data-luci-rejected"))
            document
                .querySelectorAll("[data-luci-home-card]")
                .forEach((node) => {
                    const item = node as HTMLElement
                    item.removeAttribute("data-luci-home-card")
                    item.style.removeProperty("--luci-card-ratio")
                    item.style.removeProperty("--luci-card-width")
                })
            document
                .querySelectorAll("[data-luci-home-gallery]")
                .forEach((gallery) =>
                    gallery.removeAttribute("data-luci-home-gallery")
                )
            document.body.removeAttribute("data-luci-curation-owner")
        }
    }, [])
    return <style>{HOME_RHYTHM_CSS}</style>
}

const PLAYGROUND_REJECTED = new Set([
    "Aysù",
    "AQUARELUCI_02.JPG",
    "Bazaar — Texturas 02",
    "Bazaar — Texturas 04",
    "Bazaar — Texturas 05",
])
const PLAYGROUND_ORDER = [
    "Handtracking Flor",
    "Esferas 3D",
    "Objetos em equilíbrio",
    "Bravio — Sketch joias",
    "LOEWE Agua — Filme",
    "Pintura manual",
    "MBOOM Beauty — IA + 3D",
    "Volvo — Filme experimental",
    "Jeph GTA",
    "Mescla",
    "AXIS — Idoso",
    "Handtracking cerâmica",
    "Piscina — Estudo de imagem",
    "Remake Britney",
    "STILLS_MONICA_DICREDDO.MP4",
    "LOEWE Agua — Still",
    "The Substance — Kaiber",
    "Avião — Estudo de movimento",
    "AXIS_05.JPG",
    "TELA_IA.MP4",
    "Clipe poste fofo",
    "Bazaar — Texturas 01",
    "Moda — Filme experimental",
    "Remake Hannah Montana",
    "AXIS_03.JPG",
    "Bazaar — Texturas 03",
    "AXIS_06.MP4",
]
const PLAYGROUND_CSS = `
[data-luci-pg-hidden]{display:none!important}
[data-luci-pg-gallery]{grid-template-columns:repeat(auto-fill,minmax(110px,1fr))!important;column-gap:32px!important;row-gap:48px!important;align-items:start!important}
[data-luci-pg-card],[data-luci-pg-card="featured"]{width:110px!important;grid-column:span 1!important;align-self:start!important;justify-self:start!important;min-width:0!important}
[data-luci-pg-card] [data-framer-name="Content Wrapper"]{aspect-ratio:1!important;height:110px!important;min-height:0!important}
[data-luci-pg-card] img,[data-luci-pg-card] video{object-fit:contain!important}
@media(max-width:809px){[data-luci-pg-gallery]{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))!important;column-gap:20px!important;row-gap:36px!important}[data-luci-pg-card],[data-luci-pg-card="featured"]{width:96px!important}[data-luci-pg-card] [data-framer-name="Content Wrapper"]{height:96px!important}}
`
function PlaygroundCuration() {
    React.useEffect(() => {
        if (
            window.location.pathname.replace(/\/$/, "") !== "/playground" ||
            document.body.hasAttribute("data-luci-pg-owner")
        )
            return
        document.body.setAttribute("data-luci-pg-owner", "")
        const featured = new Set([
            "Handtracking Flor",
            "MBOOM Beauty — IA + 3D",
            "Bravio — Sketch joias",
        ])
        const landscape = new Set([
            "Handtracking Flor",
            "LOEWE Agua — Filme",
            "LOEWE Agua — Still",
            "Mescla",
            "Bravio — Sketch joias",
            "MBOOM Beauty — IA + 3D",
        ])
        const apply = () => {
            if (window.location.pathname.replace(/\/$/, "") !== "/playground")
                return
            document
                .querySelectorAll('main [data-framer-name="Content Wrapper"]')
                .forEach((media, index) => {
                    const component = media.parentElement
                    const card = component?.parentElement
                    if (!card || !component) return
                    const caption =
                        component.querySelector("p")?.textContent?.trim() || ""
                    card.parentElement?.setAttribute("data-luci-pg-gallery", "")
                    const position = PLAYGROUND_ORDER.indexOf(caption)
                    card.style.order = String(
                        position < 0
                            ? PLAYGROUND_ORDER.length + index
                            : position
                    )
                    if (PLAYGROUND_REJECTED.has(caption)) {
                        card.setAttribute("data-luci-pg-hidden", "")
                        return
                    }
                    const columns = getComputedStyle(
                        card.parentElement!
                    ).gridTemplateColumns.split(" ").length
                    const large = featured.has(caption) && columns > 4
                    card.setAttribute(
                        "data-luci-pg-card",
                        large ? "featured" : "regular"
                    )
                    const ratio = landscape.has(caption)
                        ? large
                            ? "3 / 2"
                            : "4 / 3"
                        : ["4 / 5", "3 / 4", "1", "4 / 5"][index % 4]
                    card.style.setProperty("--luci-pg-ratio", ratio)
                })
        }
        apply()
        const observer = new LuciObserver(apply)
        observer.observe(document.body, { childList: true, subtree: true })
        window.addEventListener("resize", apply)
        return () => {
            observer.disconnect()
            window.removeEventListener("resize", apply)
            document
                .querySelectorAll("[data-luci-pg-hidden]")
                .forEach((card) => card.removeAttribute("data-luci-pg-hidden"))
            document.querySelectorAll("[data-luci-pg-card]").forEach((node) => {
                const card = node as HTMLElement
                card.removeAttribute("data-luci-pg-card")
                card.style.removeProperty("--luci-pg-ratio")
                card.style.removeProperty("order")
            })
            document
                .querySelectorAll("[data-luci-pg-gallery]")
                .forEach((gallery) =>
                    gallery.removeAttribute("data-luci-pg-gallery")
                )
            document.body.removeAttribute("data-luci-pg-owner")
        }
    }, [])
    return <style>{PLAYGROUND_CSS}</style>
}

const HOME_HOVER_CSS = `
[data-luci-home-gallery] > [data-luci-home-card][data-luci-natural]{flex:0 0 var(--luci-natural-width)!important;width:var(--luci-natural-width)!important}
[data-luci-home-gallery] [data-luci-home-card][data-luci-natural] [data-framer-name="Content Wrapper"]{aspect-ratio:var(--luci-natural-ratio)!important;height:auto!important;min-height:0!important}

[data-luci-home-gallery] > article[data-luci-home-card] > [data-framer-name="Content Wrapper"]{aspect-ratio:auto!important;height:auto!important;min-height:0!important}
[data-luci-home-gallery] > article[data-luci-home-card] video{display:block!important;width:100%!important;height:auto!important;max-width:none!important;object-fit:contain!important}
/* antes de medir a mídia: já nasce com a largura e a altura finais (4:5), sem salto entre os projetos */
[data-luci-home-gallery] > [data-luci-home-card]:not([data-luci-natural]){flex:0 0 calc(0.82*(100% - (var(--luci-visible-count,3) - 1)*var(--luci-gallery-gap))/var(--luci-visible-count,3))!important;width:calc(0.82*(100% - (var(--luci-visible-count,3) - 1)*var(--luci-gallery-gap))/var(--luci-visible-count,3))!important}
[data-luci-home-gallery] > [data-luci-home-card]:not([data-luci-natural]) [data-framer-name="Content Wrapper"]{aspect-ratio:4 / 5!important;height:auto!important;min-height:0!important;overflow:hidden!important}
[data-luci-home-gallery] > [data-luci-home-card]:not([data-luci-natural]) [data-framer-name="Content Wrapper"] :is(video,img){width:100%!important;height:100%!important;object-fit:cover!important}

body[data-luci-hover-owner] [data-framer-name="Sticky Area"],body[data-luci-hover-owner] [data-framer-name="Sticky Area"] *{pointer-events:none!important}
body[data-luci-hover-owner] [data-framer-name="Sticky Area"] [data-framer-name="Project Bar"],body[data-luci-hover-owner] [data-framer-name="Sticky Area"] [data-framer-name="Project Bar"] *{pointer-events:auto!important}

[data-luci-home-gallery]{display:flex!important;flex-wrap:nowrap!important;align-items:flex-start!important;justify-content:flex-start!important;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none!important;scroll-behavior:auto!important;scroll-snap-type:none!important;overscroll-behavior-x:contain;--luci-gallery-gap:20px;column-gap:var(--luci-gallery-gap)!important}
[data-luci-home-gallery]::-webkit-scrollbar{display:none}
[data-luci-home-gallery]:focus-visible{outline:1px solid currentColor;outline-offset:6px}
[data-luci-home-gallery] > [data-luci-home-card]{flex:0 0 calc((100% - (var(--luci-visible-count,3) - 1)*var(--luci-gallery-gap))/var(--luci-visible-count,3))!important;width:calc((100% - (var(--luci-visible-count,3) - 1)*var(--luci-gallery-gap))/var(--luci-visible-count,3))!important}
@media(max-width:809px){[data-luci-home-gallery]{--luci-gallery-gap:10px;}}
@media(prefers-reduced-motion:reduce){[data-luci-home-gallery]{scroll-behavior:auto}}

[data-luci-home-gallery]{cursor:grab;touch-action:pan-x pan-y}
[data-luci-home-gallery] img{-webkit-user-drag:none;user-select:none}
[data-luci-home-gallery][data-luci-dragging]{cursor:grabbing;user-select:none}
`

function HomeInfoToggle() {
    React.useEffect(() => {
        if (
            window.location.pathname.replace(/\/$/, "") !== "" ||
            document.body.dataset.luciInfoOwner
        )
            return
        document.body.dataset.luciInfoOwner = "true"
        const setup = () =>
            document
                .querySelectorAll<HTMLElement>(
                    '[data-framer-name^="Project Bar"]'
                )
                .forEach((bar) => {
                    const icon = bar.querySelector<HTMLElement>(
                        '[data-framer-name="Icon Wrapper"]'
                    )
                    if (!icon) return
                    icon.setAttribute("role", "button")
                    icon.setAttribute("aria-label", "Informações do projeto")
                    icon.setAttribute(
                        "aria-expanded",
                        String(bar.hasAttribute("data-luci-info-open"))
                    )
                })
        const toggle = (e: Event) => {
            const icon =
                e.target instanceof Element
                    ? e.target.closest<HTMLElement>(
                          '[data-framer-name="Icon Wrapper"]'
                      )
                    : null
            const bar = icon?.closest<HTMLElement>(
                '[data-framer-name^="Project Bar"]'
            )
            if (!bar) return
            if (e instanceof KeyboardEvent && !["Enter", " "].includes(e.key))
                return
            e.preventDefault()
            e.stopImmediatePropagation()
            const open = bar.toggleAttribute("data-luci-info-open")
            icon!.setAttribute("aria-expanded", String(open))
        }
        const blockNative = (e: Event) => {
            if (
                e.target instanceof Element &&
                e.target.closest('[data-framer-name="Icon Wrapper"]')
            ) {
                e.preventDefault()
                e.stopImmediatePropagation()
            }
        }
        setup()
        const ob = new LuciObserver(setup)
        ob.observe(document.body, { childList: true, subtree: true })
        document.addEventListener("pointerdown", toggle, true)
        document.addEventListener("click", blockNative, true)
        document.addEventListener("keydown", toggle, true)
        return () => {
            ob.disconnect()
            document.removeEventListener("pointerdown", toggle, true)
            document.removeEventListener("click", blockNative, true)
            document.removeEventListener("keydown", toggle, true)
            delete document.body.dataset.luciInfoOwner
        }
    }, [])
    return (
        <style>{`body[data-luci-info-owner] [data-framer-name^="Project Bar"],body[data-luci-info-owner] [data-framer-name^="Project Bar"]>[data-framer-name="Container"]{height:auto!important;max-height:none!important;overflow:visible!important}
body[data-luci-info-owner] [data-framer-name^="Project Bar"] [data-framer-name="Info"]{display:grid!important;grid-template-rows:0fr;padding:0!important;position:relative!important;inset:auto!important;width:100%!important;min-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:hidden!important;margin-top:0!important;opacity:0!important;visibility:hidden;flex:none!important;transition:grid-template-rows .5s cubic-bezier(.22,1,.36,1),margin-top .5s cubic-bezier(.22,1,.36,1),padding-bottom .5s cubic-bezier(.22,1,.36,1),opacity .3s ease,visibility .5s}
body[data-luci-info-owner] [data-luci-info-open] [data-framer-name="Info"]{grid-template-rows:1fr;margin-top:6px!important;padding-bottom:36px!important;opacity:1!important;visibility:visible}
body[data-luci-info-owner] [data-framer-name^="Project Bar"] [data-framer-name="Info"]>div{min-height:0!important;overflow:hidden!important;width:100%!important;min-width:100%!important;max-width:none!important;position:relative!important}
body[data-luci-info-owner] [data-framer-name^="Project Bar"] [data-framer-name="Info"] p{width:100%!important;max-width:720px!important;white-space:normal!important;font-size:16px!important;line-height:1.5!important;margin:0!important;transform:translateY(6px);transition:transform .5s cubic-bezier(.22,1,.36,1)}
body[data-luci-info-owner] [data-luci-info-open] [data-framer-name="Info"] p{transform:translateY(0)}
body[data-luci-info-owner] [data-framer-name="Icon Wrapper"]{position:relative;cursor:pointer;min-width:24px;min-height:24px}
body[data-luci-info-owner] [data-framer-name="Icon Wrapper"]>*{visibility:hidden!important}
body[data-luci-info-owner] [data-framer-name="Icon Wrapper"]::before,body[data-luci-info-owner] [data-framer-name="Icon Wrapper"]::after{content:'';position:absolute;left:50%;top:50%;background:#111;transform:translate(-50%,-50%);transition:opacity .25s ease,transform .35s ease}
body[data-luci-info-owner] [data-framer-name="Icon Wrapper"]::after{width:22px;height:1px}
body[data-luci-info-owner] [data-framer-name="Icon Wrapper"]::before{width:1px;height:22px}
body[data-luci-info-owner] [data-luci-info-open] [data-framer-name="Icon Wrapper"]::before{opacity:0;transform:translate(-50%,-50%) rotate(90deg)}
@media(prefers-reduced-motion:reduce){body[data-luci-info-owner] [data-framer-name="Info"],body[data-luci-info-owner] [data-framer-name="Info"] p{transition:none}}
`}</style>
    )
}

// Intercala cards de imagem e de vídeo, espalhando o grupo menor entre o maior
// imagens que a Luci pediu para remover do site
const REMOVED_MEDIA = /cj0Kt1sC0Y3rbLyUEFiFi2nSa2c/

function alternateMedia(cards: HTMLElement[]): HTMLElement[] {
    const isVideo = (c: HTMLElement) => !!c.querySelector("video")
    const vids = cards.filter(isVideo)
    const imgs = cards.filter((c) => !isVideo(c))
    if (!vids.length || !imgs.length) return cards
    const [big, small] =
        vids.length > imgs.length
            ? [vids, imgs]
            : imgs.length > vids.length
              ? [imgs, vids]
              : isVideo(cards[0])
                ? [vids, imgs]
                : [imgs, vids]
    if (big.length === small.length) {
        const out: HTMLElement[] = []
        big.forEach((c, i) => out.push(c, small[i]))
        return out
    }
    // espalha o grupo menor nos intervalos do maior
    const out: HTMLElement[] = []
    const gaps = big.length - 1 || 1
    let placed = 0
    big.forEach((c, i) => {
        out.push(c)
        const due = Math.round(((i + 1) * small.length) / gaps)
        while (placed < small.length && placed < due && i < big.length - 1) {
            out.push(small[placed++])
        }
    })
    while (placed < small.length) out.push(small[placed++])
    return out
}

let homeColumns = 3
function HomeGalleryControls() {
    React.useEffect(() => {
        if (
            window.location.pathname.replace(/\/$/, "") !== "" ||
            document.body.dataset.luciGalleryControls
        )
            return
        document.body.dataset.luciGalleryControls = "true"
        const hosts = new Map<HTMLElement, HTMLElement>()
        const setup = () =>
            document
                .querySelectorAll<HTMLElement>("[data-luci-home-gallery]")
                .forEach((g) => {
                    if (hosts.has(g) || g.hasAttribute("data-luci-bvg-old"))
                        return
                    // todas as galerias começam no tamanho médio (ou no último escolhido)
                    g.dataset.luciColumns = String(homeColumns)
                    const block =
                        g.closest(
                            '[data-framer-name="2 Column - Mobile"], [data-framer-name="4 Column - Desktop"]'
                        ) || g.parentElement
                    const native = block?.querySelector<HTMLElement>(
                        '[data-framer-name="Layout Toggle"]'
                    )
                    if (!block) return
                    const host = document.createElement("div")
                    host.dataset.luciGalleryButtons = "true"
                    Object.assign(host.style, {
                        display: "flex",
                        gap: "12px",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        pointerEvents: "auto",
                    })
                    const values = [2, 3, 5]
                    values.forEach((count, i) => {
                        const b = document.createElement("button")
                        b.type = "button"
                        b.setAttribute(
                            "aria-label",
                            [
                                "Imagens grandes",
                                "Imagens médias",
                                "Imagens pequenas",
                            ][i]
                        )
                        Object.assign(b.style, {
                            border: "0",
                            padding: "3px",
                            background: "transparent",
                            cursor: "pointer",
                            width: "27px",
                            height: "27px",
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(" + [2, 2, 3][i] + ",1fr)",
                            gap: "2px",
                        })
                        for (let n = 0; n < [2, 4, 9][i]; n++) {
                            const cell = document.createElement("span")
                            cell.style.background = "currentColor"
                            b.appendChild(cell)
                        }
                        const update = () =>
                            Array.from(host.children).forEach((btn, j) => {
                                btn.setAttribute(
                                    "aria-pressed",
                                    String(
                                        values[j] ===
                                            Number(g.dataset.luciColumns || 3)
                                    )
                                )
                                ;(btn as HTMLElement).style.color =
                                    values[j] ===
                                    Number(g.dataset.luciColumns || 3)
                                        ? "#000"
                                        : "#bbb"
                            })
                        b.addEventListener("click", (e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            // muda em todas as galerias da home
                            homeColumns = count
                            hosts.forEach((_, gallery) => {
                                gallery.dataset.luciColumns = String(count)
                                gallery.scrollLeft = 0
                            })
                            window.dispatchEvent(new Event("resize"))
                            hosts.forEach((h) =>
                                h.dispatchEvent(new Event("luci-sync"))
                            )
                        })
                        host.appendChild(b)
                        update()
                        host.addEventListener("luci-sync", update)
                    })
                    if (native) {
                        native.style.setProperty("display", "none", "important")
                        native.insertAdjacentElement("afterend", host)
                        const title = native.parentElement
                        if (title) title.dataset.luciGalleryTitle = "true"
                        Object.assign(host.style, {
                            position: "absolute",
                            right: "0",
                            top: "50%",
                            transform: "translateY(-50%)",
                            zIndex: "10",
                            margin: "0",
                        })
                    } else {
                        host.style.marginBottom = "12px"
                        g.insertAdjacentElement("beforebegin", host)
                    }
                    hosts.set(g, host)
                })
        setup()
        const ob = new LuciObserver(setup)
        ob.observe(document.body, { childList: true, subtree: true })
        return () => {
            ob.disconnect()
            hosts.forEach((h) => h.remove())
            delete document.body.dataset.luciGalleryControls
        }
    }, [])
    return null
}

function HomeHoverGalleries() {
    React.useEffect(() => {
        if (
            window.location.pathname.replace(/\/$/, "") !== "" ||
            document.body.hasAttribute("data-luci-hover-owner")
        )
            return
        document.body.setAttribute("data-luci-hover-owner", "")
        const reduced = matchMedia("(prefers-reduced-motion:reduce)")
        const prepared = new Map<
            HTMLElement,
            { tabindex: string | null; label: string | null }
        >()
        let active: HTMLElement | null = null,
            frame = 0,
            last = 0,
            cycle = 0,
            position = 0
        const stop = () => {
            cancelAnimationFrame(frame)
            frame = 0
            last = 0
            active?.removeAttribute("data-luci-sliding")
            active = null
        }
        const tick = (time: number) => {
            if (
                !active ||
                !active.isConnected ||
                document.hidden ||
                reduced.matches ||
                window.location.pathname.replace(/\/$/, "") !== ""
            ) {
                stop()
                return
            }
            const rect = active.getBoundingClientRect()
            const max = cycle
            if (max <= 1 || rect.bottom <= 0 || rect.top >= innerHeight) {
                stop()
                return
            }
            if (last) {
                position = (position + Math.min(time - last, 64) * 0.018) % max
                active.scrollLeft = position
            }
            last = time

            frame = requestAnimationFrame(tick)
        }
        const start = (gallery: HTMLElement | null) => {
            if (gallery === active) return
            stop()
            if (
                !gallery ||
                reduced.matches ||
                gallery.scrollWidth - gallery.clientWidth <= 1
            )
                return
            active = gallery
            position = gallery.scrollLeft
            const first = gallery.querySelector<HTMLElement>(
                "[data-luci-home-card]:not([data-luci-home-clone]):not([data-luci-rejected])"
            )
            const clone = gallery.querySelector<HTMLElement>(
                "[data-luci-home-clone]"
            )
            cycle =
                first && clone
                    ? clone.offsetLeft - first.offsetLeft
                    : gallery.scrollWidth - gallery.clientWidth
            if (cycle <= 0) return
            gallery.setAttribute("data-luci-sliding", "")
            frame = requestAnimationFrame(tick)
        }
        const find = (target: EventTarget | null) =>
            target instanceof Element
                ? target.closest<HTMLElement>("[data-luci-home-gallery]")
                : null
        let dragging: {
            gallery: HTMLElement
            id: number
            x: number
            y: number
            scroll: number
            moved: boolean
            mouse: boolean
        } | null = null
        let suppressClick = false
        const down = (event: PointerEvent) => {
            // arrastar por código só com mouse; no toque o celular rola sozinho (nativo, com inércia)
            if (event.pointerType !== "mouse") return
            const gallery = find(event.target)
            if (!gallery || event.button !== 0) return
            stop()
            suppressClick = false
            dragging = {
                gallery,
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
                scroll: gallery.scrollLeft,
                moved: false,
                mouse: event.pointerType === "mouse",
            }
        }
        const move = (event: PointerEvent) => {
            if (!dragging || dragging.id !== event.pointerId) return
            const delta = event.clientX - dragging.x
            if (
                !dragging.moved &&
                Math.abs(delta) > 5 &&
                Math.abs(delta) > Math.abs(event.clientY - dragging.y)
            ) {
                dragging.moved = true
                dragging.gallery.setAttribute("data-luci-dragging", "")
                dragging.gallery.setPointerCapture(event.pointerId)
            }
            if (!dragging.moved) return
            event.preventDefault()
            const first = dragging.gallery.querySelector<HTMLElement>(
                "[data-luci-home-card]:not([data-luci-home-clone])"
            )
            const clone = dragging.gallery.querySelector<HTMLElement>(
                "[data-luci-home-clone]"
            )
            const travel =
                first && clone ? clone.offsetLeft - first.offsetLeft : 0
            const next = dragging.scroll - delta
            dragging.gallery.scrollLeft =
                travel > 0 ? ((next % travel) + travel) % travel : next
        }
        const up = (event: PointerEvent) => {
            if (!dragging || dragging.id !== event.pointerId) return
            const drag = dragging
            dragging = null
            suppressClick = drag.moved
            drag.gallery.removeAttribute("data-luci-dragging")
            if (drag.gallery.hasPointerCapture(event.pointerId))
                drag.gallery.releasePointerCapture(event.pointerId)
            const rect = drag.gallery.getBoundingClientRect()
            if (
                drag.mouse &&
                event.type !== "pointercancel" &&
                event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom
            )
                start(drag.gallery)
        }
        const click = (event: MouseEvent) => {
            if (suppressClick && find(event.target)) {
                event.preventDefault()
                event.stopImmediatePropagation()
                suppressClick = false
            }
        }
        const preventNativeDrag = (event: DragEvent) => {
            if (find(event.target)) event.preventDefault()
        }
        const pointer = (event: PointerEvent) => {
            if (event.pointerType === "mouse" && !dragging)
                start(find(event.target))
        }
        const leave = (event: PointerEvent) => {
            if (
                event.pointerType === "mouse" &&
                active &&
                find(event.relatedTarget) !== active
            )
                stop()
        }
        const focus = (event: FocusEvent) => start(find(event.target))
        const blur = (event: FocusEvent) => {
            if (active && find(event.relatedTarget) !== active) stop()
        }
        const key = (event: KeyboardEvent) => {
            const gallery = find(event.target)
            if (
                !gallery ||
                event.target !== gallery ||
                !["ArrowLeft", "ArrowRight"].includes(event.key)
            )
                return
            event.preventDefault()
            stop()
            const card = gallery.querySelector<HTMLElement>(
                "[data-luci-home-card]:not([data-luci-rejected])"
            )
            gallery.scrollLeft +=
                (event.key === "ArrowRight" ? 1 : -1) *
                ((card?.getBoundingClientRect().width || 200) +
                    parseFloat(getComputedStyle(gallery).columnGap))
        }
        const counts = new WeakMap<HTMLElement, number>()
        const prepare = () => {
            if (window.location.pathname.replace(/\/$/, "") !== "") return
            document
                .querySelectorAll<HTMLElement>("[data-luci-home-gallery]")
                .forEach((gallery) => {
                    gallery.style.setProperty(
                        "--luci-visible-count",
                        String(
                            innerWidth <= 809
                                ? Number(gallery.dataset.luciColumns || 3) / 2
                                : Number(gallery.dataset.luciColumns || 3)
                        )
                    )
                    Array.from(gallery.children).forEach((node) => {
                        if (
                            node.hasAttribute("data-luci-home-card") &&
                            (/^(Bazaar — Tipografia|Bolsas — Retouching 3D)$/i.test(
                                node.textContent?.trim() || ""
                            ) ||
                                REMOVED_MEDIA.test(
                                    (node as HTMLElement).innerHTML
                                ))
                        )
                            node.remove()
                    })
                    let cards = Array.from(gallery.children).filter(
                        (node) =>
                            node.hasAttribute("data-luci-home-card") &&
                            !node.hasAttribute("data-luci-home-clone") &&
                            !node.hasAttribute("data-luci-rejected")
                    ) as HTMLElement[]
                    // alterna imagem e vídeo: nunca dois vídeos colados
                    const ordered = alternateMedia(cards)
                    if (ordered.some((c, i) => c !== cards[i])) {
                        const ref = gallery.querySelector(
                            "[data-luci-home-clone]"
                        )
                        ordered.forEach((c) => gallery.insertBefore(c, ref))
                        cards = ordered
                        counts.delete(gallery)
                    }
                    if (cards.length && counts.get(gallery) !== cards.length) {
                        counts.set(gallery, cards.length)
                        gallery
                            .querySelectorAll("[data-luci-home-clone]")
                            .forEach((node) => node.remove())
                        // uma cópia basta quando o projeto já tem bastante card (menos peso no celular)
                        // no celular (toque) não há volta infinita: menos cards e rolagem nativa
                        const touch = matchMedia("(pointer: coarse)").matches
                        const copies = touch
                            ? 0
                            : cards.length >= 6
                              ? 1
                              : Math.ceil(8 / cards.length)
                        for (let repeat = 0; repeat < copies; repeat++)
                            cards.forEach((card) => {
                                const clone = card.cloneNode(
                                    true
                                ) as HTMLElement
                                clone.setAttribute("data-luci-home-clone", "")
                                clone.setAttribute("aria-hidden", "true")
                                clone.setAttribute("inert", "")
                                clone.removeAttribute("id")
                                clone
                                    .querySelectorAll("[id]")
                                    .forEach((node) =>
                                        node.removeAttribute("id")
                                    )
                                // cópias não baixam nada até chegarem perto da tela
                                clone
                                    .querySelectorAll("img")
                                    .forEach((im) =>
                                        im.setAttribute("loading", "lazy")
                                    )
                                // nas cópias, vídeo vira só a capa: menos memória e
                                // nenhum vídeo extra tocando no celular
                                clone
                                    .querySelectorAll("video")
                                    .forEach((vd) => {
                                        const poster = vd.getAttribute("poster")
                                        if (poster) {
                                            const im = document.createElement("img")
                                            im.src = poster
                                            im.alt = ""
                                            im.loading = "lazy"
                                            im.decoding = "async"
                                            im.className = vd.className
                                            im.setAttribute("style", vd.getAttribute("style") || "")
                                            im.style.objectFit = "cover"
                                            im.style.width = "100%"
                                            im.style.height = "100%"
                                            im.style.display = "block"
                                            vd.replaceWith(im)
                                        } else {
                                            vd.removeAttribute("autoplay")
                                            vd.setAttribute("data-luci-autoplay", "")
                                            vd.setAttribute("preload", "none")
                                        }
                                    })
                                gallery.appendChild(clone)
                            })
                    }
                    const gap =
                        parseFloat(getComputedStyle(gallery).columnGap) || 20
                    const visible =
                        innerWidth <= 809
                            ? Number(gallery.dataset.luciColumns || 3) / 2
                            : Number(gallery.dataset.luciColumns || 3)
                    const baseWidth =
                        (gallery.clientWidth - gap * (visible - 1)) / visible
                    Array.from(gallery.children).forEach((node) => {
                        if (
                            !(node instanceof HTMLElement) ||
                            !node.hasAttribute("data-luci-home-card")
                        )
                            return
                        const video =
                            node.querySelector<HTMLVideoElement>("video")
                        const img = node.querySelector<HTMLImageElement>("img")
                        let w =
                            video?.videoWidth ||
                            Number(video?.getAttribute("width")) ||
                            img?.naturalWidth ||
                            Number(img?.getAttribute("width")) ||
                            0
                        let h =
                            video?.videoHeight ||
                            Number(video?.getAttribute("height")) ||
                            img?.naturalHeight ||
                            Number(img?.getAttribute("height")) ||
                            0
                        if (video && !video.videoWidth && video.poster) {
                            try {
                                const poster = new URL(video.poster)
                                w =
                                    Number(poster.searchParams.get("width")) ||
                                    w
                                h =
                                    Number(poster.searchParams.get("height")) ||
                                    h
                            } catch {}
                        }
                        if (!w || !h) return
                        node.setAttribute("data-luci-natural", "")
                        const cropped =
                            w / h < 0.7 ||
                            (h > w &&
                                /BVLGARI — (Detalhe|Fragrâncias)/i.test(
                                    node.textContent || ""
                                ))
                        node.toggleAttribute("data-luci-cropped", cropped)
                        node.style.setProperty(
                            "--luci-natural-ratio",
                            w + " / " + (cropped ? h * 0.7 : h)
                        )
                        // mesma altura em todas as galerias: horizontais
                        // ficam mais largas em vez de mais baixas
                        const rh = cropped ? h * 0.7 : h
                        const targetH = baseWidth * 0.82 * 1.25
                        const width =
                            h > w
                                ? baseWidth * 0.82
                                : Math.min(
                                      targetH * (w / rh),
                                      baseWidth * 2.2,
                                      gallery.clientWidth *
                                          (innerWidth <= 809 ? 1.5 : 0.9)
                                  )
                        node.style.setProperty(
                            "--luci-natural-width",
                            width + "px"
                        )
                    })
                    const first = cards[0]
                    const clone = gallery.querySelector<HTMLElement>(
                        "[data-luci-home-clone]"
                    )
                    if (first && clone) {
                        const travel = clone.offsetLeft - first.offsetLeft
                        gallery.style.setProperty(
                            "--luci-home-travel",
                            travel + "px"
                        )
                        gallery.style.setProperty(
                            "--luci-home-duration",
                            Math.max(40, travel / 24) + "s"
                        )
                    }
                    if (!prepared.has(gallery)) {
                        prepared.set(gallery, {
                            tabindex: gallery.getAttribute("tabindex"),
                            label: gallery.getAttribute("aria-label"),
                        })
                        gallery.setAttribute("tabindex", "0")
                        gallery.setAttribute(
                            "aria-label",
                            "Galeria de " +
                                (gallery
                                    .querySelector("p")
                                    ?.textContent?.trim() || "projeto")
                        )
                    }
                })
        }
        const wrapScroll = (event: Event) => {
            const gallery =
                event.target instanceof HTMLElement &&
                event.target.matches("[data-luci-home-gallery]")
                    ? event.target
                    : null
            if (!gallery) return
            const first = gallery.querySelector<HTMLElement>(
                "[data-luci-home-card]:not([data-luci-home-clone])"
            )
            const clone = gallery.querySelector<HTMLElement>(
                "[data-luci-home-clone]"
            )
            const travel =
                first && clone ? clone.offsetLeft - first.offsetLeft : 0
            if (travel > 0 && gallery.scrollLeft >= travel)
                gallery.scrollLeft %= travel
        }
        document.addEventListener("scroll", wrapScroll, {
            capture: true,
            passive: true,
        })
        // cada imagem/vídeo que carrega pedia um recálculo completo da home;
        // agora junta tudo em no máximo um por quadro
        let soon = 0
        const prepareSoon = () => {
            if (soon) return
            soon = requestAnimationFrame(() => {
                soon = 0
                prepare()
            })
        }
        // no celular a barra do navegador muda a altura ao rolar: só largura importa
        let lastW = window.innerWidth
        const onResize = (e: Event) => {
            if (e.isTrusted && window.innerWidth === lastW) return
            lastW = window.innerWidth
            prepareSoon()
        }
        document.addEventListener("loadedmetadata", prepareSoon, true)
        document.addEventListener("load", prepareSoon, true)
        window.addEventListener("resize", onResize)
        prepare()
        const observer = new LuciObserver(prepare)
        observer.observe(document.body, { childList: true, subtree: true })

        document.addEventListener("pointerover", pointer, true)
        document.addEventListener("pointermove", pointer, true)
        document.addEventListener("pointerdown", down, true)
        document.addEventListener("pointermove", move, {
            capture: true,
            passive: false,
        })
        document.addEventListener("pointerup", up, true)
        document.addEventListener("pointercancel", up, true)
        document.addEventListener("click", click, true)
        document.addEventListener("dragstart", preventNativeDrag, true)
        document.addEventListener("pointerout", leave, true)

        document.addEventListener("focusout", blur, true)
        document.addEventListener("keydown", key, true)
        document.addEventListener("visibilitychange", stop)
        reduced.addEventListener("change", stop)
        return () => {
            stop()
            observer.disconnect()
            document.removeEventListener("scroll", wrapScroll, true)
            document.removeEventListener("loadedmetadata", prepareSoon, true)
            document.removeEventListener("load", prepareSoon, true)
            window.removeEventListener("resize", onResize)
            if (soon) cancelAnimationFrame(soon)
            document.removeEventListener("pointerover", pointer, true)
            document.removeEventListener("pointermove", pointer, true)
            document.removeEventListener("pointerdown", down, true)
            document.removeEventListener("pointermove", move, true)
            document.removeEventListener("pointerup", up, true)
            document.removeEventListener("pointercancel", up, true)
            document.removeEventListener("click", click, true)
            document.removeEventListener("dragstart", preventNativeDrag, true)
            document.removeEventListener("pointerout", leave, true)
            document.removeEventListener("focusin", focus, true)
            document.removeEventListener("focusout", blur, true)
            document.removeEventListener("keydown", key, true)
            document.removeEventListener("visibilitychange", stop)
            reduced.removeEventListener("change", stop)
            prepared.forEach((previous, gallery) => {
                gallery
                    .querySelectorAll("[data-luci-home-clone]")
                    .forEach((clone) => clone.remove())
                gallery.style.removeProperty("--luci-visible-count")
                if (previous.tabindex === null)
                    gallery.removeAttribute("tabindex")
                else gallery.setAttribute("tabindex", previous.tabindex)
                if (previous.label === null)
                    gallery.removeAttribute("aria-label")
                else gallery.setAttribute("aria-label", previous.label)
            })
            document.body.removeAttribute("data-luci-hover-owner")
        }
    }, [])
    return <style>{HOME_HOVER_CSS}</style>
}

const NEW_PG_MEDIA = [
    {
        caption: "Volvo — Filme experimental",
        poster: "https://framerusercontent.com/images/Axlzc9A9BalvzKa9VzKO5kTErdU.png?width=640&height=1138",
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/VaypxT3QW5qHcVgpQP5qTKnNg.mp4",
    },
    {
        caption: "Objetos em equilíbrio",
        poster: "https://framerusercontent.com/images/dd0AbO39pQsVF2TYVQXgLKcm8.png?width=640&height=1138",
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/Npz9Tvo5XxMQlZeFgUdo3JWoeE.mp4",
    },
    {
        caption: "Avião — Estudo de movimento",
        poster: "https://framerusercontent.com/images/w4z9jAHX2Qq56crJZ7LqkwHwlIU.png?width=640&height=360",
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/1HGMl1wP5RoYUCCVaJgTp2umRu4.mp4",
    },
    {
        caption: "Moda — Filme experimental",
        poster: "https://framerusercontent.com/images/6f76G0E2l6BpFUl4gkSnAy5vBA.png?width=640&height=1138",
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/pYGdvO7rXavEdlLnzSyg9PHfzTI.mp4",
    },
    {
        caption: "Piscina — Estudo de imagem",
        src: "https://framerusercontent.com/images/de9xVCfu93xbMG4v5cHKNabGA.png?width=2816&height=1584",
        image: true,
    },
]
const NEW_UNNI_MEDIA = {
    poster: "https://framerusercontent.com/images/zIeTLcnVNBmIWiKxWz6LrecpKy8.png?width=640&height=1138",
    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/orIfyOB8gKxFrfUX9nVRCfHHbc.mp4",
}

const NEW_MEDIA_CSS = `
.luci-new-pg{color:#fff;font-family:"Fragment Mono",monospace;box-sizing:border-box}
.luci-new-pg p{font-family:"Fragment Mono",monospace!important;font-size:11px!important;line-height:1.3!important;color:#fff!important;margin:8px 0 0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase}
.luci-new-pg [data-framer-name="Content Wrapper"]{display:flex;align-items:center;justify-content:center;width:100%;overflow:hidden}
.luci-new-pg video,.luci-new-pg img{display:block;width:100%;height:100%;object-fit:contain}
.luci-new-motion{font-family:Switzer,sans-serif;margin-top:40px;color:#000}
.luci-new-motion h3{font-size:24px;font-weight:500;letter-spacing:-.025em;line-height:1.2;margin:0 0 12px}
.luci-new-motion p{margin:0 0 24px;max-width:620px}
.luci-new-motion video{display:block;width:min(380px,100%);aspect-ratio:9/16;object-fit:contain;background:#ece8e2}
`
function NewPortfolioMedia() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    const [kind, setKind] = React.useState("")
    React.useEffect(() => {
        const path = window.location.pathname.replace(/\/$/, "")
        if (path !== "/playground") return
        if (document.body.hasAttribute("data-luci-new-media-owner")) return
        document.body.setAttribute("data-luci-new-media-owner", "")
        const clearOwner = () =>
            document.body.removeAttribute("data-luci-new-media-owner")
        const find = () => {
            const node = document.querySelector<HTMLElement>(
                path === "/playground" ? "[data-luci-pg-gallery]" : "#motion"
            )
            if (node) {
                setTarget((current) => (current === node ? current : node))
                setKind(path)
                return true
            }
            return false
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-luci-pg-gallery"],
        })
        return () => {
            observer.disconnect()
            clearOwner()
        }
    }, [])
    if (!target) return null

    return createPortal(
        <>
            <style>{NEW_MEDIA_CSS}</style>
            {NEW_PG_MEDIA.map((media) => (
                <article
                    key={media.caption}
                    className="luci-new-pg"
                    data-luci-pg-card="regular"
                >
                    <div>
                        <div data-framer-name="Content Wrapper">
                            {media.image ? (
                                <img
                                    src={media.src}
                                    alt={media.caption}
                                    loading="lazy"
                                />
                            ) : (
                                <video
                                    src={media.src}
                                    poster={media.poster}
                                    aria-label={media.caption}
                                    muted
                                    data-luci-autoplay=""
                                    loop
                                    playsInline
                                    preload="metadata"
                                />
                            )}
                        </div>
                        <p title={media.caption}>{media.caption}</p>
                    </div>
                </article>
            ))}
        </>,
        target
    )
}

function UnniStickerMotion() {
    return (
        <>
            <style>{NEW_MEDIA_CSS}</style>
            <article className="luci-new-motion" data-luci-new-motion="unni">
                <h3>Unni Studio — Adesivos</h3>
                <p>
                    Os adesivos do Unni Studio ganham movimento: um estudo das
                    aplicações da identidade visual.
                </p>
                <video
                    src={NEW_UNNI_MEDIA.src}
                    poster={NEW_UNNI_MEDIA.poster}
                    aria-label="Unni Studio — Adesivos em movimento"
                    muted
                    data-luci-autoplay=""
                    loop
                    playsInline
                    controls={false}
                    preload="metadata"
                />
            </article>
        </>
    )
}

const WORK_BATCH_MEDIA = {
    "ai-video": [
        {
            title: "Itaú — Orla e cidade",
            description:
                "Três cenas em vídeo com IA para o Itaú: personagens, bicicletas e movimento entre a orla e a cidade.",
            media: [
                {
                    caption: "Itaú — Cena na orla",
                    poster: "https://framerusercontent.com/images/KoN3OS3rPvLIVn2qGwHti5Fve9g.jpg?width=1080&height=1920",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/GfrwRnlX2VKqw6qoqNy60cvE.mp4",
                },
                {
                    caption: "Itaú — Bicicletas em movimento",
                    poster: "https://framerusercontent.com/images/ZTEtTxx12yLWlirxM6ugS0aw0.jpg?width=1080&height=1920",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/GoqSY4MPFAecIptMY6Rd8HQSuzw.mp4",
                },
                {
                    caption: "Itaú — Cena urbana",
                    poster: "https://framerusercontent.com/images/5L2T5odukCJl0lgGmho3wwj0GYo.jpg?width=1080&height=1920",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/pp0i3B1xXru6N4aGQW6vJDVfKo.mp4",
                },
            ],
        },
        {
            title: "Loucos por manteiga",
            description:
                "Filme de produto com IA em que a textura, a composição e o movimento contam a história.",
            media: [
                {
                    caption: "Loucos por manteiga",
                    poster: "https://framerusercontent.com/images/iKW2zARXewVE3M06SSx2j77ab4.jpg?width=720&height=1280",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/QixovAYPYP047FIu2pJxYoXtjQ.mp4",
                },
            ],
        },
    ],
    motion: [
        {
            title: "Moda — Estudos de motion",
            description:
                "Filmes de moda e composições editoriais animadas, com ritmo de revista.",
            media: [
                {
                    caption: "Moda — Filme",
                    poster: "https://framerusercontent.com/images/aRARAIoYHPaHXYX3cnGoXWOVbxE.jpg?width=720&height=1280",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/pYGdvO7rXavEdlLnzSyg9PHfzTI.mp4",
                },
                {
                    caption: "Moda — Composição animada",
                    poster: "https://framerusercontent.com/images/9fEaqScMZ5GsZuhXxc7RV3YT1rA.jpg?width=720&height=898",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/gcPaue6SbTueOTX5RW4VJklK3I.mp4",
                },
            ],
        },
        {
            title: "Harper’s Bazaar — Imagens e tipografia",
            description:
                "Sequência de imagens com animação tipográfica para a Harper’s Bazaar.",
            media: [
                {
                    caption: "Harper’s Bazaar — Imagens e tipografia",
                    poster: "https://framerusercontent.com/images/LAtZvUf5CC3jHb5w7pWDvPMR6bE.jpg?width=720&height=1280",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/jx0anlyrrmNtDRXej3IzcD3PnkI.mp4",
                },
            ],
        },
        {
            title: "Itaú — Rock in Rio",
            description:
                "Cenas com IA para a campanha do Itaú no Rock in Rio, feitas para o Jeferson Araujo Studio: tomadas de drone no calçadão e a bicicleta laranja do Itaú transformada em uma banda de rock na praia.",
            media: [
                {
                    caption: "Itaú — Drone",
                    poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/video-01.jpg",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/video-01.mp4",
                },
                {
                    src: "https://framerusercontent.com/images/L3JIbzJ6WVajmQ9Gg1kFL0HreO8.png?width=1584&height=2816",
                    caption: "Itaú — Banda de bicicletas",
                    image: true,
                },
                {
                    caption: "Itaú — Cena 2",
                    poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/video-02.jpg",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/video-02.mp4",
                },
                {
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/foto-02.jpg",
                    caption: "Itaú — Bike vista de cima",
                    image: true,
                },
                {
                    caption: "Itaú — Cena 3",
                    poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/video-03.jpg",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/video-03.mp4",
                },
                {
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c4900c2e8bdb31a3b17e638639505fe77a1a1325/itau-rir/foto-03.jpg",
                    caption: "Itaú — Roda-gigante",
                    image: true,
                },
            ],
        },
        {
            title: "Harper’s Bazaar — Retoque 3D",
            description:
                "Retoque 3D do LUCI Studio sobre imagens criadas pelo Jeferson Araujo Studio para o Kleber Matheus Studio. A sequência mostra as etapas do processo até a imagem final.",
            media: [
                {
                    poster: "https://framerusercontent.com/images/PZ45L7VluzCwS3vQ3Pekes2v5QQ.jpg?width=720&height=908",
                    src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/53FEwI3nferzmzjnxyxCU83T6DI.mp4",
                    caption: "Chanel — Processo e retoque 3D",
                },
            ],
        },
    ],
    "design-grafico": [
        {
            title: "Kleber Matheus Studio — Layouts de divulgação",
            description:
                "Layouts de divulgação criados pelo LUCI Studio para campanhas do Kleber Matheus Studio, como as capas da Harper’s Bazaar Man.",
            media: [
                {
                    src: "https://framerusercontent.com/images/hyZct1e7dEdapoiDuSF0MhQEg.jpg?width=1080&height=1350",
                    caption: "Bazaar Man — Capa amarela",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/yO4d0EJ7fZNIdLGFvaiPQ88mw.jpg?width=1080&height=1350",
                    caption: "Jesuíta Barbosa — Layout duplo",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/gtZPKQkdiZfBdIwo8KUsIZcvc8.jpg?width=1080&height=1350",
                    caption: "Campanha — Layout 1",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/0jd64G3FnmMt1SSz9mWYBurXkM.jpg?width=1080&height=1350",
                    caption: "Jesuíta Barbosa — Preto e branco",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/afBRVVQVluBbmkC9yBZLaLOq5Ao.jpg?width=1080&height=1350",
                    caption: "Jesuíta Barbosa — Retrato",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/OfTTAVtWUQ5HFUqVIuKca15Dm4.jpg?width=1080&height=1350",
                    caption: "Bazaar Man — Capa laranja",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/Kec70kOFnB1488AhcmU4CGvqOA.jpg?width=1080&height=1350",
                    caption: "Campanha — Layout 2",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/Y2iB0ugdZmDsaIif0s8OWDEI7Y.jpg?width=1080&height=1350",
                    caption: "Campanha — Layout 3",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/jEJRsEWTqj6JW1OLPtKYhGaSYTY.jpg?width=1080&height=1350",
                    caption: "Campanha — Layout 4",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/Hsd5kl8jKngWXPxJfhMgP58ioo.jpg?width=1080&height=1350",
                    caption: "Campanha — Layout 5",
                    image: true,
                },
            ],
        },
    ],
    "ai-foto": [
        {
            title: "Achei Primeiro — Stills de produto",
            description:
                "Stills de produto com IA e tratamento de imagem para o e-commerce de luxo Achei Primeiro: bolsas, calçados, acessórios e roupas em fundos neutros, com destaque para forma, textura e acabamento.",
            media: [
                {
                    src: "https://framerusercontent.com/images/7D6lVDmrM2ntE0DM5hBKYR9mXDw.webp?width=1086&height=1448",
                    caption: "Bottega Veneta — Bolsa preta",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/LC60sr7sxGYXCtS5vrG0EYdU2bE.jpg?width=490&height=490",
                    caption: "Gucci — Horsebit loafer",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/ZEfUvZsHPIJXNjW5Bec5uVwAJGY.png?width=1792&height=2400",
                    caption: "Dsquared2 — Jaqueta",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/VPxGJvZurUMEJLhxyxWkGmOxAw.webp?width=1086&height=1448",
                    caption: "Bottega Veneta — Cassette verde",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/NaoGw3t0aZrU4lNhJUfEEokNayo.webp?width=1086&height=1448",
                    caption: "Hermès — Cinto azul",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/qVmyT9CExPa8CkrdsUHQXUxDVE.webp?width=1086&height=1448",
                    caption: "Gucci — Mocassins",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/ilH3tBSCeTJi6hcX5ReVRBEfJk.jpg?width=1086&height=1448",
                    caption: "Dsquared2 — Boné",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/5iDERdO2ZyTYDnXIoEIg3Kuv3jc.jpg?width=1086&height=1448",
                    caption: "Dsquared2 — Cinto",
                    image: true,
                },
                {
                    src: "https://framerusercontent.com/images/9cuaLH8poRwQduXt15OCsOsVPw.png?width=1000&height=1250",
                    caption: "Off-White — Óculos",
                    image: true,
                },
            ],
        },
    ],
}

const WORK_BATCH_CSS = `
.luci-work-batch{margin-top:48px;width:100%;font-family:Switzer,sans-serif}
.luci-work-batch article{margin-bottom:64px}
.luci-work-batch h3{font-size:22px;line-height:1.2;font-weight:500;letter-spacing:-.025em;margin:0 0 12px}
.luci-work-batch article>p{margin-bottom:24px}
.luci-work-batch-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;align-items:start}
.luci-work-batch figure{margin:0;min-width:0}
.luci-work-batch-media{width:100%;aspect-ratio:4/5;overflow:hidden;background:#f3f3f3}
.luci-work-batch video,.luci-work-batch img{display:block;width:100%;height:100%;object-fit:contain}
.luci-work-batch figcaption{font-family:"Fragment Mono",monospace;font-size:12px;line-height:1.35;color:#000;margin-top:10px;text-transform:uppercase}
@media(max-width:809px){.luci-work-batch-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.luci-work-batch article{margin-bottom:44px}}
@media(max-width:479px){.luci-work-batch-grid{grid-template-columns:1fr}.luci-work-batch-media{max-height:460px}}
`
function WorkMediaGroup({ group }) {
    const [page, setPage] = React.useState(0)
    const pages = Math.ceil(group.media.length / 3)
    return (
        <article>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="luci-work-batch-grid">
                {group.media.slice(page * 3, page * 3 + 3).map((media) => (
                    <figure key={media.src}>
                        <div className="luci-work-batch-media">
                            {media.image ? (
                                <img
                                    src={media.src}
                                    alt={media.caption}
                                    loading="lazy"
                                />
                            ) : (
                                <video
                                    src={media.src}
                                    poster={media.poster}
                                    aria-label={media.caption}
                                    muted
                                    data-luci-autoplay=""
                                    loop
                                    playsInline
                                    controls={false}
                                    preload="metadata"
                                />
                            )}
                        </div>
                        <figcaption>{media.caption}</figcaption>
                    </figure>
                ))}
            </div>
            {pages > 1 && (
                <div
                    style={{
                        display: "flex",
                        gap: 16,
                        alignItems: "center",
                        marginTop: 20,
                        fontFamily: '"Fragment Mono", monospace',
                        fontSize: 12,
                    }}
                >
                    <button
                        aria-label={"Materiais anteriores de " + group.title}
                        disabled={page === 0}
                        onClick={() => setPage(page - 1)}
                        style={{
                            background: "transparent",
                            border: "1px solid currentColor",
                            padding: "8px 12px",
                            cursor: "pointer",
                        }}
                    >
                        ←
                    </button>
                    <span>
                        {page * 3 + 1}–
                        {Math.min(page * 3 + 3, group.media.length)} /{" "}
                        {group.media.length}
                    </span>
                    <button
                        aria-label={"Próximos materiais de " + group.title}
                        disabled={page === pages - 1}
                        onClick={() => setPage(page + 1)}
                        style={{
                            background: "transparent",
                            border: "1px solid currentColor",
                            padding: "8px 12px",
                            cursor: "pointer",
                        }}
                    >
                        →
                    </button>
                </div>
            )}
        </article>
    )
}
function NewWorkBatch({ area }: { area: string }) {
    const groups = WORK_BATCH_MEDIA[area] || []
    return (
        <div className="luci-work-batch" data-luci-work-batch={area}>
            <style>{WORK_BATCH_CSS}</style>
            {groups.map((group) => (
                <WorkMediaGroup key={group.title} group={group} />
            ))}
        </div>
    )
}

// ── Playground no celular: abertura em tela cheia ─────────────────────
// Ao entrar no /playground pelo celular, alguns projetos passam em sequência
// cobrindo a tela; um toque fecha a abertura e revela os outros em miniatura.
const PG_INTRO_CSS = `
.luci-pgi{position:fixed;inset:0;z-index:2147483000;background:#0e0e0e;color:#fff;overflow:hidden;font-family:Switzer,Arial,sans-serif;font-weight:500;cursor:pointer;transition:opacity .55s ease,transform .55s cubic-bezier(.2,.7,.2,1)}
.luci-pgi.is-out{opacity:0;transform:scale(.94);pointer-events:none}
.luci-pgi-s{position:absolute;inset:0;opacity:0;transition:opacity .3s ease}
.luci-pgi-s.is-on{opacity:1}
.luci-pgi-s img,.luci-pgi-s video{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.08);transition:transform 1.4s ease-out}
.luci-pgi-s.is-on img,.luci-pgi-s.is-on video{transform:scale(1)}
.luci-pgi-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 22%,transparent 70%,rgba(0,0,0,.5))}
.luci-pgi-top{position:absolute;top:18px;left:16px;right:16px;display:flex;justify-content:space-between;font-size:15px;letter-spacing:-.01em}
.luci-pgi-bot{position:absolute;left:16px;right:16px;bottom:calc(22px + env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:flex-end}
.luci-pgi-bot h2{margin:0;font:500 46px/.95 Switzer,Arial,sans-serif;letter-spacing:-.045em}
.luci-pgi-bot span{font-size:15px;opacity:.75}
.luci-pgi-bar{position:absolute;left:16px;right:16px;top:46px;display:flex;gap:4px}
.luci-pgi-bar i{flex:1;height:2px;background:rgba(255,255,255,.3);overflow:hidden}
.luci-pgi-bar i b{display:block;height:100%;width:0;background:#fff}
.luci-pgi-bar i.done b{width:100%}
.luci-pgi-bar i.now b{animation:luci-pgi-fill var(--d) linear forwards}
@keyframes luci-pgi-fill{to{width:100%}}
body.luci-pg-reveal [data-luci-pg-card]{animation:luci-pg-in .6s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--luci-pg-delay,0ms)}
@keyframes luci-pg-in{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.luci-pgi-s img,.luci-pgi-s video{transform:none!important;transition:none}body.luci-pg-reveal [data-luci-pg-card]{animation:none}}
`
const PG_INTRO_STEP = 950
// projetos da abertura, nesta ordem (o MBOOM fecha a sequência)
const PG_INTRO_PICK = [
    "LOEWE Agua — Filme",
    "Moda — Filme experimental",
    "Objetos em equilíbrio",
    "LOEWE Agua — Still",
    "MBOOM Beauty — IA + 3D",
]
function PlaygroundIntro() {
    const [open, setOpen] = React.useState(false)
    const [out, setOut] = React.useState(false)
    const [slides, setSlides] = React.useState<{ src: string; video: boolean }[]>([])
    const [index, setIndex] = React.useState(0)
    React.useEffect(() => {
        const onPg =
            window.location.pathname.replace(/\/$/, "") === "/playground"
        if (!onPg || !window.matchMedia("(max-width: 809px)").matches) return
        try {
            if (sessionStorage.getItem("luci-pg-intro")) return
            sessionStorage.setItem("luci-pg-intro", "1")
        } catch {}
        setOpen(true)
        let tries = 0
        const collect = () => {
            const cards = Array.from(
                document.querySelectorAll<HTMLElement>("[data-luci-pg-card]")
            )
                .filter((c) => !c.hasAttribute("data-luci-pg-hidden"))
                .sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0))
            const found: { src: string; video: boolean }[] = []
            const caption = (c: HTMLElement) =>
                (c.querySelector("p")?.textContent || "").trim()
            const picked = PG_INTRO_PICK.map((name) =>
                cards.find((c) => caption(c) === name)
            ).filter(Boolean) as HTMLElement[]
            for (const c of picked.length >= 3 ? picked : cards) {
                const v = c.querySelector("video")
                const img = c.querySelector("img")
                const src = v
                    ? (v.getAttribute("src") || v.currentSrc || "").split("#")[0]
                    : img?.currentSrc || img?.src || ""
                if (src && !found.some((f) => f.src === src))
                    found.push({ src, video: !!v })
                if (found.length >= 6) break
            }
            if (found.length >= 3 || tries > 20) {
                if (found.length) setSlides(found)
                else setOpen(false)
                return true
            }
            tries++
            return false
        }
        if (collect()) return
        const t = window.setInterval(() => {
            if (collect()) window.clearInterval(t)
        }, 200)
        return () => window.clearInterval(t)
    }, [])
    React.useEffect(() => {
        if (!open) return
        const prev = document.documentElement.style.overflow
        document.documentElement.style.overflow = "hidden"
        return () => {
            document.documentElement.style.overflow = prev
        }
    }, [open])
    React.useEffect(() => {
        if (!open || out || slides.length < 2) return
        const t = window.setTimeout(
            () => setIndex((i) => (i + 1) % slides.length),
            PG_INTRO_STEP
        )
        return () => window.clearTimeout(t)
    }, [open, out, index, slides.length])
    const close = () => {
        if (out) return
        setOut(true)
        document
            .querySelectorAll<HTMLElement>("[data-luci-pg-card]")
            .forEach((c, i) =>
                c.style.setProperty(
                    "--luci-pg-delay",
                    Math.min(i * 45, 700) + "ms"
                )
            )
        document.body.classList.add("luci-pg-reveal")
        window.setTimeout(() => setOpen(false), 560)
        window.setTimeout(
            () => document.body.classList.remove("luci-pg-reveal"),
            1600
        )
    }
    if (!open) return null
    return createPortal(
        <div
            className={"luci-pgi" + (out ? " is-out" : "")}
            role="button"
            tabIndex={0}
            aria-label="Ver todos os projetos do Playground"
            onClick={close}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") close()
            }}
        >
            <style>{PG_INTRO_CSS}</style>
            {slides.map((s, i) => (
                <div
                    key={s.src}
                    className={"luci-pgi-s" + (i === index ? " is-on" : "")}
                    aria-hidden="true"
                >
                    {s.video ? (
                        <video
                            src={s.src + "#t=0.1"}
                            muted
                            playsInline
                            autoPlay
                            loop
                            preload="auto"
                        />
                    ) : (
                        <img src={s.src} alt="" decoding="async" />
                    )}
                </div>
            ))}
            <div className="luci-pgi-shade" />
            <div className="luci-pgi-bar" aria-hidden="true">
                {slides.map((s, i) => (
                    <i
                        key={s.src}
                        className={i < index ? "done" : i === index ? "now" : ""}
                        style={{ ["--d" as any]: PG_INTRO_STEP + "ms" }}
                    >
                        <b key={i === index ? "on" + index : "off"} />
                    </i>
                ))}
            </div>
            <div className="luci-pgi-top">
                <span>LUCI Studio°</span>
                <span>
                    {String(index + 1).padStart(2, "0")}/
                    {String(Math.max(slides.length, 1)).padStart(2, "0")}
                </span>
            </div>
            <div className="luci-pgi-bot">
                <h2>Playground</h2>
                <span>Toque para ver todos ↓</span>
            </div>
        </div>,
        document.body
    )
}

function PlaygroundLightbox() {
    const [media, setMedia] = React.useState<any>(null)
    const [closing, setClosing] = React.useState(false)
    const [needsTap, setNeedsTap] = React.useState(false)
    const [frame, setFrame] = React.useState(0)
    // prévia ao passar o mouse (computador)
    const [peek, setPeek] = React.useState<any>(null)
    const [peekOn, setPeekOn] = React.useState(false)
    const origin = React.useRef<HTMLElement | null>(null)
    const closeButton = React.useRef<HTMLButtonElement | null>(null)
    const videoRef = React.useRef<HTMLVideoElement | null>(null)
    const close = React.useCallback(() => {
        // saída suave: anima e só depois desmonta
        setClosing(true)
        window.setTimeout(() => {
            setMedia(null)
            setClosing(false)
            requestAnimationFrame(() =>
                origin.current?.focus({ preventScroll: true })
            )
        }, 260)
    }, [])
    // o vídeo começa a tocar ainda dentro do toque (o iPhone bloqueia o autoplay
    // em modo de pouca bateria) e continua de onde estava no card
    React.useLayoutEffect(() => {
        setNeedsTap(false)
        setFrame(0)
        const v = videoRef.current
        if (!media || !media.video || !v) return
        try {
            if (media.start) v.currentTime = media.start
        } catch {}
        const p = v.play()
        if (p) p.catch(() => setNeedsTap(true))
    }, [media])
    // animação quadro a quadro (ex.: Mescla) também anima ampliada
    React.useEffect(() => {
        const frames = media?.frames || (peekOn ? peek?.frames : undefined)
        if (!frames || frames.length < 2) return
        const t = window.setInterval(
            () => setFrame((f) => (f + 1) % frames.length),
            900
        )
        return () => window.clearInterval(t)
    }, [media, peek, peekOn])
    React.useEffect(() => {
        if (!window.location.pathname.includes("playground")) return
        if (document.body.dataset.luciLightboxOwner) return
        document.body.dataset.luciLightboxOwner = "true"
        const open = (event: any) => {
            if (
                event.type === "keydown" &&
                event.key !== "Enter" &&
                event.key !== " "
            )
                return
            const card = (event.target as HTMLElement)?.closest<HTMLElement>(
                "[data-luci-pg-card]"
            )
            if (!card) return
            const video = card.querySelector("video")
            const image = card.querySelector("img")
            const src = video
                ? (
                      video.currentSrc ||
                      video.src ||
                      video.querySelector("source")?.src ||
                      ""
                  ).split("#")[0]
                : image?.currentSrc || image?.src
            if (!src) return
            event.preventDefault()
            event.stopPropagation()
            origin.current = card
            setPeekOn(false)
            const stop = image?.getAttribute("data-lci-stop-motion")
            const frames = stop
                ? STOP_MOTION_PROJECTS.find((c) => c.label === stop)?.frames
                : undefined
            setMedia({
                src,
                video: !!video,
                poster: video?.poster,
                start: video && video.readyState > 1 ? video.currentTime : 0,
                frames,
                caption:
                    card.querySelector("p")?.textContent ||
                    image?.alt ||
                    "Playground",
            })
        }
        const prepare = () =>
            document
                .querySelectorAll<HTMLElement>("[data-luci-pg-card]")
                .forEach((card) => {
                    if (
                        card.querySelector("p")?.textContent?.trim() ===
                        "Remake Britney"
                    ) {
                        const video = card.querySelector("video")
                        const replacement =
                            "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/D00UkTmpyi7hkwjhGDv1iNzM.mp4"
                        if (video && video.src !== replacement) {
                            video.src = replacement
                            video.poster =
                                "https://framerusercontent.com/images/M2UQetPruMaaECmXRqbengIWDg.jpg?width=716&height=806"
                            video.load()
                        }
                    }
                    card.tabIndex = 0
                    card.setAttribute("role", "button")
                    card.setAttribute(
                        "aria-label",
                        "Ampliar " +
                            (card.querySelector("p")?.textContent ||
                                "imagem ou vídeo")
                    )
                    card.style.cursor = "zoom-in"
                })
        prepare()
        const observer = new LuciObserver(prepare)
        observer.observe(document.body, { childList: true, subtree: true })
        document.addEventListener("click", open, true)
        document.addEventListener("keydown", open, true)
        const fine = matchMedia("(hover: hover) and (pointer: fine)").matches
        let current: HTMLElement | null = null
        let timer = 0
        const mediaOf = (card: HTMLElement) => {
            const video = card.querySelector("video")
            const image = card.querySelector("img")
            const src = video
                ? (video.currentSrc || video.src || "").split("#")[0]
                : image?.currentSrc || image?.src
            if (!src) return null
            const stop = image?.getAttribute("data-lci-stop-motion")
            return {
                src,
                video: !!video,
                poster: video?.poster,
                start: video && video.readyState > 1 ? video.currentTime : 0,
                frames: stop
                    ? STOP_MOTION_PROJECTS.find((c) => c.label === stop)?.frames
                    : undefined,
                caption: card.querySelector("p")?.textContent || "Playground",
            }
        }
        const over = (event: PointerEvent) => {
            if (!fine || event.pointerType !== "mouse") return
            const card = (event.target as HTMLElement)?.closest<HTMLElement>(
                "[data-luci-pg-card]"
            )
            if (!card || card === current) return
            current = card
            window.clearTimeout(timer)
            timer = window.setTimeout(() => {
                const m = mediaOf(card)
                if (!m) return
                setPeek(m)
                setPeekOn(true)
            }, 90)
        }
        const out = (event: PointerEvent) => {
            if (!fine || !current) return
            const to = event.relatedTarget as HTMLElement | null
            if (to && current.contains(to)) return
            if (to?.closest?.("[data-luci-pg-card]")) return
            current = null
            window.clearTimeout(timer)
            setPeekOn(false)
        }
        document.addEventListener("pointerover", over, true)
        document.addEventListener("pointerout", out, true)
        return () => {
            observer.disconnect()
            window.clearTimeout(timer)
            document.removeEventListener("pointerover", over, true)
            document.removeEventListener("pointerout", out, true)
            document.removeEventListener("click", open, true)
            document.removeEventListener("keydown", open, true)
            delete document.body.dataset.luciLightboxOwner
        }
    }, [])
    React.useEffect(() => {
        if (!media) return
        const overflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        closeButton.current?.focus()
        const keys = (event: KeyboardEvent) => {
            if (event.key === "Escape") close()
            if (event.key === "Tab") {
                const buttons = Array.from(
                    document.querySelectorAll<HTMLElement>(
                        "[data-luci-lightbox] button, [data-luci-lightbox] video"
                    )
                )
                if (buttons.length < 2) {
                    event.preventDefault()
                    closeButton.current?.focus()
                }
            }
        }
        document.addEventListener("keydown", keys)
        return () => {
            document.body.style.overflow = overflow
            document.removeEventListener("keydown", keys)
        }
    }, [media, close])
    const peekLayer =
        peek && !media && typeof document !== "undefined"
            ? createPortal(
                  <div
                      data-luci-peek=""
                      aria-hidden="true"
                      style={{
                          position: "fixed",
                          inset: 0,
                          zIndex: 2147482000,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          pointerEvents: "none",
                          opacity: peekOn ? 1 : 0,
                          transition: "opacity .45s cubic-bezier(.16,1,.3,1)",
                      }}
                  >
                      <div
                          style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              gap: 12,
                              transform: peekOn
                                  ? "translateY(0) scale(1)"
                                  : "translateY(10px) scale(.96)",
                              transition:
                                  "transform .6s cubic-bezier(.16,1,.3,1)",
                          }}
                      >
                          {peek.video ? (
                              <video
                                  key={peek.src}
                                  src={peek.src}
                                  poster={peek.poster}
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                  preload="auto"
                                  onLoadedMetadata={(e) => {
                                      try {
                                          if (peek.start)
                                              e.currentTarget.currentTime =
                                                  peek.start
                                      } catch {}
                                  }}
                                  style={{
                                      display: "block",
                                      maxWidth: "42vw",
                                      maxHeight: "62vh",
                                      width: "auto",
                                      height: "auto",
                                      boxShadow: "0 30px 80px rgba(0,0,0,.45)",
                                  }}
                              />
                          ) : (
                              <img
                                  src={
                                      peek.frames
                                          ? peek.frames[frame % peek.frames.length]
                                          : peek.src
                                  }
                                  alt=""
                                  style={{
                                      display: "block",
                                      maxWidth: "42vw",
                                      maxHeight: "62vh",
                                      width: "auto",
                                      height: "auto",
                                      boxShadow: "0 30px 80px rgba(0,0,0,.45)",
                                  }}
                              />
                          )}
                          <p
                              style={{
                                  margin: 0,
                                  color: "#fff",
                                  fontFamily: '"Fragment Mono", monospace',
                                  fontSize: 11,
                                  textTransform: "uppercase",
                                  mixBlendMode: "difference",
                              }}
                          >
                              {peek.caption}
                          </p>
                      </div>
                  </div>,
                  document.body
              )
            : null
    if (!media || typeof document === "undefined") return peekLayer
    const mediaStyle: React.CSSProperties = {
        maxWidth: "92vw",
        maxHeight: "80vh",
        width: "auto",
        height: "auto",
        objectFit: "contain",
        animation: closing
            ? "luciLbMediaOut .26s cubic-bezier(.4,0,1,1) both"
            : "luciLbMediaIn .8s cubic-bezier(.16,1,.3,1) both",
    }
    return createPortal(
        <div
            data-luci-lightbox=""
            role="dialog"
            aria-modal="true"
            aria-label={media.caption}
            onClick={(event) => {
                if (event.target === event.currentTarget) close()
            }}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 2147483000,
                background: "rgba(0,0,0,.88)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "56px 24px 24px",
                gap: 16,
                animation: closing
                    ? "luciLbOut .26s ease-in both"
                    : "luciLbIn .55s ease-out both",
            }}
        >
            <style>{`@keyframes luciLbIn{from{opacity:0}to{opacity:1}}@keyframes luciLbOut{from{opacity:1}to{opacity:0}}@keyframes luciLbMediaIn{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}@keyframes luciLbMediaOut{from{opacity:1;transform:none}to{opacity:0;transform:scale(.98)}}@media (prefers-reduced-motion:reduce){[data-luci-lightbox],[data-luci-lightbox] *{animation:none!important}}`}</style>
            <button
                ref={closeButton}
                onClick={close}
                aria-label="Fechar ampliação"
                style={{
                    position: "absolute",
                    top: 16,
                    right: 20,
                    border: 0,
                    background: "transparent",
                    color: "white",
                    fontSize: 32,
                    cursor: "pointer",
                    padding: 8,
                }}
            >
                ×
            </button>
            {media.video ? (
                <video
                    ref={videoRef}
                    key={media.src}
                    src={media.src}
                    poster={media.poster}
                    controls={needsTap}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    tabIndex={0}
                    onClick={(e) => {
                        const v = e.currentTarget
                        if (v.paused) v.play().catch(() => {})
                    }}
                    style={mediaStyle}
                />
            ) : (
                <img
                    src={
                        media.frames
                            ? media.frames[frame % media.frames.length]
                            : media.src
                    }
                    alt={media.caption}
                    style={mediaStyle}
                />
            )}
            <p
                style={{
                    margin: 0,
                    color: "white",
                    fontFamily: '"Fragment Mono", monospace',
                    fontSize: 11,
                    textTransform: "uppercase",
                    textAlign: "center",
                    animation: closing
                        ? "luciLbOut .2s ease-in both"
                        : "luciLbIn .5s .15s ease-out both",
                }}
            >
                {media.caption}
            </p>
        </div>,
        document.body
    )
}

const HOME_BAZAAR_NEW = [
    {
        poster: "https://framerusercontent.com/images/kDCv3QL4OXTzT4W6xN0dmDUMvY.jpg?width=720&height=1280",
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/XqcG1FnFvh7LNxFdHldlTRrwct0.mp4",
        caption: "Bazaar — Filme editorial",
    },
    {
        poster: "https://framerusercontent.com/images/DQ8hrWas1DgrlQCzLp6Dd45cGPA.jpg?width=1280&height=266",
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/Q0NyP1jVMFacfT3yOSggEwcpPig.mp4",
        caption: "Bazaar — Teaser",
    },
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/jx0anlyrrmNtDRXej3IzcD3PnkI.mp4",
        poster: "https://framerusercontent.com/images/LAtZvUf5CC3jHb5w7pWDvPMR6bE.jpg?width=720&height=1280",
        caption: "Bazaar — Imagens e tipografia",
    },
    {
        poster: "https://framerusercontent.com/images/WJ8xpUbpFZB8ayzQ7gMg0P4kRMU.jpg?width=720&height=1280",
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/lJ3p2DjR2UuAnaOVOEdYYdkXYA.mp4",
        caption: "Bazaar — Motion editorial",
    },
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/aOJERhlNzb8irsE8rZjdRNrSzWY.mp4",
        caption: "Bazaar — Bolsas em movimento",
    },
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/pzeiPD2mYj7jUBMnT5GkXgWM5Fc.mp4",
        caption: "Bazaar Man — Jesuíta Barbosa",
    },
    {
        src: "https://framerusercontent.com/images/YwD0m3umjScXoOwenWtNTTQMCT4.jpg?width=1440&height=1817",
        caption: "Bazaar — Chanel no gelo",
        image: true,
        width: 1440,
        height: 1817,
    },
    {
        src: "https://framerusercontent.com/images/VxhkAIzoOi9tXuTzTJj2qxBvUTY.jpg?width=1080&height=1362",
        caption: "Bazaar — Processo 3D",
        image: true,
        width: 1080,
        height: 1362,
    },
    {
        src: "https://framerusercontent.com/images/BnlML2fmBIe3a5kxD8nQ13D898.jpg?width=1080&height=1350",
        caption: "Bazaar — Lais Oliveira",
        image: true,
        width: 1080,
        height: 1350,
    },
    {
        src: "https://framerusercontent.com/images/dH1iAWWTwflGIcWIXRaatt7qjQ.jpg?width=1080&height=1350",
        caption: "Bazaar — Eliza Douglas",
        image: true,
        width: 1080,
        height: 1350,
    },
]

// Espaços iguais entre todos os projetos da home (computador e celular):
// mede os projetos nativos e aplica as mesmas medidas aos inseridos (Meta, Bormam)
function HomeSpacingSync() {
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        const HOSTS =
            "[data-luci-meta-project],[data-luci-bormam-project],[data-luci-eubrasil-project],[data-luci-springs-project],[data-luci-krisna-project],[data-luci-itau-project]"
        const median = (v: number[]) => {
            const a = v.filter((n) => isFinite(n)).sort((x, y) => x - y)
            return a.length ? a[Math.floor(a.length / 2)] : NaN
        }
        const run = () => {
            const hosts = Array.from(document.querySelectorAll<HTMLElement>(HOSTS))
            if (!hosts.length) return
            // barras ficam presas no topo ao rolar: só mede com a página no início
            if (window.scrollY > 4) return
            const visible = (e: Element) => e.getBoundingClientRect().height > 0
            // cada faixa fica com a altura dos seus cards (sem sobra embaixo
            // por causa de um card 1-5px mais alto fora da tela)
            document
                .querySelectorAll<HTMLElement>("[data-luci-home-gallery]")
                .forEach((g) => {
                    if (!visible(g)) return
                    g.style.height = ""
                    const gr = g.getBoundingClientRect()
                    const h = Math.max(
                        ...Array.from(
                            g.querySelectorAll<HTMLElement>(":scope > [data-luci-home-card]")
                        )
                            .map((c) => c.getBoundingClientRect())
                            .filter((r) => r.right > gr.left && r.left < gr.right)
                            .map((r) => r.height)
                    )
                    if (isFinite(h) && h > 40 && g.scrollHeight - h > 0.5 && g.scrollHeight - h <= 12)
                        g.style.height = Math.round(h) + "px"
                })
            const bars = Array.from(
                document.querySelectorAll<HTMLElement>('[data-framer-name="Project Bar"]')
            ).filter((b) => !b.closest(HOSTS) && !b.closest("[data-luci-home-clone]") && visible(b))
            const gals = Array.from(
                document.querySelectorAll<HTMLElement>("[data-luci-home-gallery]")
            ).filter((g) => !g.closest(HOSTS) && !g.hasAttribute("data-luci-bvg-old") && visible(g))
            if (!bars.length || !gals.length) return
            const items = [
                ...bars.map((e) => ({ t: "b", r: e.getBoundingClientRect() })),
                ...gals.map((e) => ({ t: "g", r: e.getBoundingClientRect() })),
            ].sort((a, b) => a.r.top - b.r.top)
            const b2g: number[] = []
            const g2b: number[] = []
            items.forEach((it, i) => {
                const next = items[i + 1]
                if (!next) return
                if (it.t === "b" && next.t === "g") b2g.push(next.r.top - it.r.bottom)
                if (it.t === "g" && next.t === "b") g2b.push(next.r.top - it.r.bottom)
            })
            const barH = median(bars.map((b) => b.getBoundingClientRect().height))
            const toGal = median(b2g)
            const toNext = median(g2b)
            if (!isFinite(barH) || !isFinite(toGal) || !isFinite(toNext)) return
            hosts.forEach((host) => {
                const slot = host.querySelector<HTMLElement>("[data-luci-meta-slot]")
                if (slot) {
                    slot.style.height = Math.round(barH) + "px"
                    slot.style.marginBottom = Math.round(toGal) + "px"
                }
                host.style.paddingBottom = Math.max(0, Math.round(toNext)) + "px"
            })
        }
        let raf = 0
        const soon = () => {
            if (raf) return
            raf = requestAnimationFrame(() => {
                raf = 0
                run()
            })
        }
        const timers = [300, 1200, 3000].map((t) => window.setTimeout(run, t))
        const mo = new LuciObserver(soon)
        mo.observe(document.body, { childList: true, subtree: true })
        let w = window.innerWidth
        const onResize = () => {
            if (window.innerWidth === w) return
            w = window.innerWidth
            window.setTimeout(run, 250)
        }
        window.addEventListener("resize", onResize)
        return () => {
            mo.disconnect()
            timers.forEach((t) => window.clearTimeout(t))
            window.removeEventListener("resize", onResize)
        }
    }, [])
    return null
}

function HomeMetaProject() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    const [native, setNative] = React.useState(false)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        if (document.body.dataset.luciMetaOwner) return
        document.body.dataset.luciMetaOwner = "true"
        let host: HTMLElement | null = null
        const find = () => {
            if (host?.isConnected) return
            const gallery = Array.from(
                document.querySelectorAll<HTMLElement>(
                    "[data-luci-home-gallery]"
                )
            ).find((node) =>
                node.textContent?.includes("Harper’s Bazaar — Capas 2025")
            )
            const section = gallery?.closest(
                '[data-framer-name="Section Projects"]'
            )
            if (!gallery || !section) return
            let anchor: HTMLElement = gallery
            while (anchor.parentElement && anchor.parentElement !== section)
                anchor = anchor.parentElement
            if (anchor.parentElement !== section) return
            host = document.createElement("div")
            host.dataset.luciMetaProject = "true"
            host.style.width = "100%"
            host.style.minWidth = "0"
            anchor.insertAdjacentElement("afterend", host)
            // barra igual às outras: copia a barra nativa e troca os textos
            const native = anchor.querySelector<HTMLElement>(
                '[data-framer-name="Project Bar"]'
            )
            if (native) {
                const bar = native.cloneNode(true) as HTMLElement
                bar.removeAttribute("data-luci-info-open")
                bar.querySelectorAll("[data-luci-gallery-buttons]").forEach(
                    (n) => n.remove()
                )
                bar.querySelectorAll("[id]").forEach((n) =>
                    n.removeAttribute("id")
                )
                const set = (sel: string, text: string) => {
                    const p = bar.querySelector(sel + " p")
                    if (p) p.textContent = text
                }
                set('[data-framer-name="TItle"]', "Meta — Muse Charm")
                set('[data-framer-name="Category"]', "Vídeo com IA")
                const details = bar.querySelector('[data-framer-name="Details"]')
                const year = details?.lastElementChild
                if (year && !year.hasAttribute("data-framer-name"))
                    year.remove()
                const categoryComma = bar.querySelector(
                    '[data-framer-name="Category"]'
                )?.children[1]
                categoryComma?.remove()
                const info = bar.querySelector('[data-framer-name="Info"] p')
                if (info)
                    info.textContent =
                        "Série de filmes com IA para o Muse Charm, da Meta: o acessório e o personagem ganham vida em cenas curtas de produto, com foco em textura, luz e movimento."
                // igual às outras: o texto do + abre por cima, sem empurrar a galeria
                const slot = document.createElement("div")
                slot.dataset.luciMetaSlot = "true"
                // fica presa no topo ao rolar, como as barras dos outros projetos
                slot.style.position = "sticky"
                slot.style.height = "45px"
                slot.style.marginBottom = "18px"
                slot.style.zIndex = "8"
                const syncTop = () => {
                    const sticky = native.parentElement
                    const top = sticky ? getComputedStyle(sticky).top : "0px"
                    slot.style.top = top && top !== "auto" ? top : "0px"
                }
                syncTop()
                window.addEventListener("resize", syncTop)
                bar.style.position = "absolute"
                bar.style.top = "0"
                bar.style.left = "0"
                bar.style.right = "0"
                bar.style.background = getComputedStyle(native).backgroundColor
                slot.appendChild(bar)
                host.appendChild(slot)
                setNative(true)
            }
            setTarget(host)
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-luci-home-gallery"],
        })
        return () => {
            observer.disconnect()
            host?.remove()
            delete document.body.dataset.luciMetaOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <>
            {!native && <div
                data-framer-name="Project Bar Meta"
                style={{
                    display: "flex",
                    flexDirection: "column",
                    marginBottom: 18,
                    fontFamily: "Switzer, Arial, sans-serif",
                    fontSize: 16,
                    fontWeight: 500,
                    lineHeight: 1.3,
                }}
            >
                <div
                    data-framer-name="Container"
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                >
                    <div
                        data-framer-name="Details"
                        style={{ display: "flex", flexWrap: "wrap", gap: 4 }}
                    >
                        <p style={{ margin: 0, color: "#000" }}>
                            Meta — Muse Charm
                            <span style={{ color: "rgba(0,0,0,.4)" }}>,</span>
                        </p>
                        <p style={{ margin: 0, color: "rgba(0,0,0,.4)" }}>
                            Vídeo com IA
                        </p>
                    </div>
                    <div
                        data-framer-name="Icon Wrapper"
                        tabIndex={0}
                        style={{ width: 24, height: 24, flex: "none" }}
                    />
                </div>
                <div data-framer-name="Info">
                    <div>
                        <p style={{ fontWeight: 400, color: "#000" }}>
                            Série de filmes com IA para o Muse Charm, da Meta:
                            o acessório e o personagem ganham vida em cenas
                            curtas de produto, com foco em textura, luz e
                            movimento.
                        </p>
                    </div>
                </div>
            </div>}
            <div
                data-luci-home-gallery="regular"
                style={{
                    display: "flex",
                    gap: 20,
                    width: "100%",
                    overflowX: "auto",
                    alignItems: "flex-start",
                }}
            >
                {[
                    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/ermTHtqFbrA7h37yoLLTmCE.mp4",
                    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/o3lO91SC4SqnnM54GVZDKIoVgk.mp4",
                    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/ryH0V7Z96wbISKzOKuO3z3Yc.mp4",
                    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/t7ydv4SSqnXJES0imRAAEP2ZYXU.mp4",
                ].map((src, index) => (
                    <article
                        key={src}
                        data-framer-name="Project Item Added Meta"
                        data-luci-home-card="regular"
                        style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                    >
                        <div
                            data-framer-name="Content Wrapper"
                            style={{ width: "100%", overflow: "hidden" }}
                        >
                            <video
                                src={src}
                                poster={src.replace(/\.mp4$/, ".jpg")}
                                aria-label={"Meta — Filme " + (index + 1)}
                                muted
                                data-luci-autoplay=""
                                loop
                                playsInline
                                controls={false}
                                preload="metadata"
                                style={{
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                }}
                            />
                        </div>
                        <p
                            style={{
                                fontSize: 12,
                                lineHeight: 1.3,
                                margin: "10px 0 0",
                                textTransform: "uppercase",
                            }}
                        >
                            Meta — Filme {String(index + 1).padStart(2, "0")}
                        </p>
                    </article>
                ))}
            </div>
        </>,
        target
    )
}

// Bormam 1920 na home, em 5º lugar (logo depois de Havaianas)
function HomeBormamProject() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        if (document.body.dataset.luciBormamOwner) return
        document.body.dataset.luciBormamOwner = "true"
        let host: HTMLElement | null = null
        const find = () => {
            if (host?.isConnected) return
            const gallery = Array.from(
                document.querySelectorAll<HTMLElement>("[data-luci-home-gallery]")
            ).find((node) => node.textContent?.includes("Havaianas — Filme 3D + IA"))
            const section = gallery?.closest('[data-framer-name="Section Projects"]')
            if (!gallery || !section) return
            let anchor: HTMLElement = gallery
            while (anchor.parentElement && anchor.parentElement !== section)
                anchor = anchor.parentElement
            if (anchor.parentElement !== section) return
            const native = anchor.querySelector<HTMLElement>(
                '[data-framer-name="Project Bar"]'
            )
            if (!native) return
            host = document.createElement("div")
            host.dataset.luciBormamProject = "true"
            host.style.width = "100%"
            host.style.minWidth = "0"
            anchor.insertAdjacentElement("afterend", host)
            // barra igual às outras: copia a barra nativa e troca os textos
            const bar = native.cloneNode(true) as HTMLElement
            bar.removeAttribute("data-luci-info-open")
            bar.querySelectorAll("[data-luci-gallery-buttons]").forEach((n) => n.remove())
            bar.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"))
            const set = (sel: string, text: string) => {
                const el = bar.querySelector(sel + " p")
                if (el) el.textContent = text
            }
            set('[data-framer-name="TItle"]', "Bormam 1920")
            set('[data-framer-name="Category"]', "Imagem com IA")
            const details = bar.querySelector('[data-framer-name="Details"]')
            const year = details?.lastElementChild
            const yearP = year?.querySelector("p")
            if (yearP && /\d{4}/.test(yearP.textContent || "")) yearP.textContent = "2026"
            const info = bar.querySelector('[data-framer-name="Info"] p')
            if (info) info.textContent = BORMAM_TEXT
            const slot = document.createElement("div")
            slot.dataset.luciMetaSlot = "true"
            slot.style.position = "sticky"
            slot.style.height = "45px"
            slot.style.marginBottom = "18px"
            slot.style.zIndex = "8"
            const sticky = native.parentElement
            const top = sticky ? getComputedStyle(sticky).top : "0px"
            slot.style.top = top && top !== "auto" ? top : "0px"
            bar.style.position = "absolute"
            bar.style.top = "0"
            bar.style.left = "0"
            bar.style.right = "0"
            bar.style.background = getComputedStyle(native).backgroundColor
            slot.appendChild(bar)
            host.appendChild(slot)
            setTarget(host)
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-luci-home-gallery"],
        })
        return () => {
            observer.disconnect()
            host?.remove()
            delete document.body.dataset.luciBormamOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <div
            data-luci-home-gallery="regular"
            style={{
                display: "flex",
                gap: 20,
                width: "100%",
                overflowX: "auto",
                alignItems: "flex-start",
            }}
        >
            {BORMAM_ITEMS.map(([file, caption]) => (
                <article
                    key={file}
                    data-framer-name="Project Item Added Bormam"
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div
                        data-framer-name="Content Wrapper"
                        style={{ width: "100%", overflow: "hidden" }}
                    >
                        <img
                            src={BORMAM_BASE + file}
                            alt={caption}
                            width={1080}
                            height={1350}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            style={{
                                display: "block",
                                width: "100%",
                                height: "auto",
                                objectFit: "cover",
                            }}
                        />
                    </div>
                    <p
                        style={{
                            fontSize: 12,
                            lineHeight: 1.3,
                            margin: "10px 0 0",
                            textTransform: "uppercase",
                        }}
                    >
                        {caption}
                    </p>
                </article>
            ))}
        </div>,
        target
    )
}

// Eu Brasil na home, em 3º lugar (logo depois de Meta); Krisna vem em seguida
const EUBRASIL_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@715dda036d47dfc48e77cf8da3cdae41f7caa7ad/eubrasil/"
const EUBRASIL_ITEMS: [string, string, number, number, boolean][] = [
    ["eubrasil-06-letras-caindo", "Eu Brasil — Letras em movimento", 720, 900, true],
    ["eubrasil-07-logotipo-empilhado", "Eu Brasil — Logotipo", 1080, 1350, false],
    ["eubrasil-03-emblemas", "Eu Brasil — Emblemas", 720, 900, true],
    ["eubrasil-04-padroes", "Eu Brasil — Padrões", 1080, 1350, false],
    ["eubrasil-05-instagram", "Eu Brasil — Instagram", 1080, 1350, false],
]
const EUBRASIL_TEXT =
    "Branding e identidade visual da Eu Brasil, marca de cultura e entretenimento criada por duas arquitetas e urbanistas para contar histórias do Brasil que a gente não aprendeu na escola. A identidade mistura o lado popular e festivo do país com a precisão de quem desenha cidades: cor forte, tipografia condensada, padrões geométricos e ilustração de traço solto. Estratégia e conteúdo por Solar Studio e Messa Assessoria."

function HomeEuBrasilProject() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        if (document.body.dataset.luciEubrasilOwner) return
        document.body.dataset.luciEubrasilOwner = "true"
        let host: HTMLElement | null = null
        const find = () => {
            if (host?.isConnected) return
            const meta = document.querySelector<HTMLElement>("[data-luci-meta-project]")
            const native = Array.from(
                document.querySelectorAll<HTMLElement>('[data-framer-name="Project Bar"]')
            ).find(
                (b) =>
                    !b.closest("[data-luci-meta-project],[data-luci-bormam-project],[data-luci-eubrasil-project],[data-luci-springs-project],[data-luci-krisna-project],[data-luci-itau-project],[data-luci-home-clone]") &&
                    b.getBoundingClientRect().height > 0
            )
            if (!meta || !native) return
            host = document.createElement("div")
            host.dataset.luciEubrasilProject = "true"
            host.style.width = "100%"
            host.style.minWidth = "0"
            meta.insertAdjacentElement("afterend", host)
            const bar = native.cloneNode(true) as HTMLElement
            bar.removeAttribute("data-luci-info-open")
            bar.querySelectorAll("[data-luci-gallery-buttons]").forEach((n) => n.remove())
            bar.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"))
            const set = (sel: string, text: string) => {
                const el = bar.querySelector(sel + " p")
                if (el) el.textContent = text
            }
            set('[data-framer-name="TItle"]', "Eu Brasil")
            set('[data-framer-name="Category"]', "Branding")
            const details = bar.querySelector('[data-framer-name="Details"]')
            const yearP = details?.lastElementChild?.querySelector("p")
            if (yearP && /\d{4}/.test(yearP.textContent || "")) yearP.textContent = "2026"
            const info = bar.querySelector('[data-framer-name="Info"] p')
            if (info) info.textContent = EUBRASIL_TEXT
            const slot = document.createElement("div")
            slot.dataset.luciMetaSlot = "true"
            slot.style.position = "sticky"
            slot.style.height = "45px"
            slot.style.marginBottom = "18px"
            slot.style.zIndex = "8"
            const sticky = native.parentElement
            const top = sticky ? getComputedStyle(sticky).top : "0px"
            slot.style.top = top && top !== "auto" ? top : "0px"
            bar.style.position = "absolute"
            bar.style.top = "0"
            bar.style.left = "0"
            bar.style.right = "0"
            bar.style.background = getComputedStyle(native).backgroundColor
            slot.appendChild(bar)
            host.appendChild(slot)
            setTarget(host)
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
            observer.disconnect()
            host?.remove()
            delete document.body.dataset.luciEubrasilOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <div
            data-luci-home-gallery="regular"
            style={{ display: "flex", gap: 20, width: "100%", overflowX: "auto", alignItems: "flex-start" }}
        >
            {EUBRASIL_ITEMS.map(([file, caption, w, h, video]) => (
                <article
                    key={file}
                    data-framer-name="Project Item Added EuBrasil"
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div data-framer-name="Content Wrapper" style={{ width: "100%", overflow: "hidden" }}>
                        {video ? (
                            <video
                                src={EUBRASIL_BASE + file + ".mp4"}
                                poster={EUBRASIL_BASE + file + ".jpg"}
                                aria-label={caption}
                                width={w}
                                height={h}
                                muted
                                data-luci-autoplay=""
                                loop
                                playsInline
                                controls={false}
                                preload="metadata"
                                style={{ display: "block", width: "100%", height: "auto", aspectRatio: w + " / " + h }}
                            />
                        ) : (
                            <img
                                src={EUBRASIL_BASE + file + ".jpg"}
                                alt={caption}
                                width={w}
                                height={h}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                style={{ display: "block", width: "100%", height: "auto", objectFit: "cover" }}
                            />
                        )}
                    </div>
                    <p style={{ fontSize: 12, lineHeight: 1.3, margin: "10px 0 0", textTransform: "uppercase" }}>
                        {caption}
                    </p>
                </article>
            ))}
        </div>,
        target
    )
}

// Springs — campanha de Natal na home, logo depois de Krisna (no lugar do Itaú storyboard)
const SPRINGS_BASE =
    "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@274a68ad9e95428f6c0349bb52e3f7f43475cec5/springs/"
const SPRINGS_ITEMS: [string, string, number, number, boolean][] = [
    ["springs-natal-filme", "Springs — Filme de Natal", 1280, 720, true],
    ["springs-carro", "Springs — Ilustração", 1080, 1440, false],
    ["springs-piscada", "Springs — Ilustração", 1080, 1440, false],
    ["springs-secador", "Springs — Ilustração", 1080, 1440, false],
    ["springs-estrada-flores", "Springs — Ilustração", 1080, 1440, false],
]
const SPRINGS_TEXT =
    "Ilustração e animação da campanha de Natal da Springs. Em traço desenhado à mão, um conversível atravessa a neve levando a árvore, os presentes e o secador “Too hot to hide”, até a estrada virar um campo de flores e o filme fechar no logo da marca."

function HomeSpringsProject() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        if (document.body.dataset.luciSpringsOwner) return
        document.body.dataset.luciSpringsOwner = "true"
        let host: HTMLElement | null = null
        const find = () => {
            if (host?.isConnected) return
            const meta = document.querySelector<HTMLElement>("[data-luci-krisna-project]")
            const native = Array.from(
                document.querySelectorAll<HTMLElement>('[data-framer-name="Project Bar"]')
            ).find(
                (b) =>
                    !b.closest("[data-luci-meta-project],[data-luci-bormam-project],[data-luci-eubrasil-project],[data-luci-springs-project],[data-luci-krisna-project],[data-luci-itau-project],[data-luci-home-clone]") &&
                    b.getBoundingClientRect().height > 0
            )
            if (!meta || !native) return
            host = document.createElement("div")
            host.dataset.luciSpringsProject = "true"
            host.style.width = "100%"
            host.style.minWidth = "0"
            meta.insertAdjacentElement("afterend", host)
            const bar = native.cloneNode(true) as HTMLElement
            bar.removeAttribute("data-luci-info-open")
            bar.querySelectorAll("[data-luci-gallery-buttons]").forEach((n) => n.remove())
            bar.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"))
            const set = (sel: string, text: string) => {
                const el = bar.querySelector(sel + " p")
                if (el) el.textContent = text
            }
            set('[data-framer-name="TItle"]', "Springs — Natal")
            set('[data-framer-name="Category"]', "Ilustração, Motion")
            const details = bar.querySelector('[data-framer-name="Details"]')
            const yearP = details?.lastElementChild?.querySelector("p")
            if (yearP && /\d{4}/.test(yearP.textContent || "")) yearP.textContent = "2026"
            const info = bar.querySelector('[data-framer-name="Info"] p')
            if (info) info.textContent = SPRINGS_TEXT
            const slot = document.createElement("div")
            slot.dataset.luciMetaSlot = "true"
            slot.style.position = "sticky"
            slot.style.height = "45px"
            slot.style.marginBottom = "18px"
            slot.style.zIndex = "8"
            const sticky = native.parentElement
            const top = sticky ? getComputedStyle(sticky).top : "0px"
            slot.style.top = top && top !== "auto" ? top : "0px"
            bar.style.position = "absolute"
            bar.style.top = "0"
            bar.style.left = "0"
            bar.style.right = "0"
            bar.style.background = getComputedStyle(native).backgroundColor
            slot.appendChild(bar)
            host.appendChild(slot)
            setTarget(host)
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
            observer.disconnect()
            host?.remove()
            delete document.body.dataset.luciSpringsOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <div
            data-luci-home-gallery="regular"
            style={{ display: "flex", gap: 20, width: "100%", overflowX: "auto", alignItems: "flex-start" }}
        >
            {SPRINGS_ITEMS.map(([file, caption, w, h, video]) => (
                <article
                    key={file}
                    data-framer-name="Project Item Added Springs"
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div data-framer-name="Content Wrapper" style={{ width: "100%", overflow: "hidden" }}>
                        {video ? (
                            <video
                                src={SPRINGS_BASE + file + ".mp4"}
                                poster={SPRINGS_BASE + file + ".jpg"}
                                aria-label={caption}
                                width={w}
                                height={h}
                                muted
                                data-luci-autoplay=""
                                loop
                                playsInline
                                controls={false}
                                preload="metadata"
                                style={{ display: "block", width: "100%", height: "auto", aspectRatio: w + " / " + h }}
                            />
                        ) : (
                            <img
                                src={SPRINGS_BASE + file + ".jpg"}
                                alt={caption}
                                width={w}
                                height={h}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                style={{ display: "block", width: "100%", height: "auto", objectFit: "cover" }}
                            />
                        )}
                    </div>
                    <p style={{ fontSize: 12, lineHeight: 1.3, margin: "10px 0 0", textTransform: "uppercase" }}>
                        {caption}
                    </p>
                </article>
            ))}
        </div>,
        target
    )
}

// Krisna na home, em 4º lugar (logo depois de Eu Brasil)
function HomeKrisnaProject() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        if (document.body.dataset.luciKrisnaOwner) return
        document.body.dataset.luciKrisnaOwner = "true"
        let host: HTMLElement | null = null
        const find = () => {
            if (host?.isConnected) return
            const meta = document.querySelector<HTMLElement>("[data-luci-eubrasil-project]")
            const native = Array.from(
                document.querySelectorAll<HTMLElement>('[data-framer-name="Project Bar"]')
            ).find(
                (b) =>
                    !b.closest("[data-luci-meta-project],[data-luci-bormam-project],[data-luci-eubrasil-project],[data-luci-springs-project],[data-luci-itau-project],[data-luci-home-clone]") &&
                    b.getBoundingClientRect().height > 0
            )
            if (!meta || !native) return
            host = document.createElement("div")
            host.dataset.luciKrisnaProject = "true"
            host.style.width = "100%"
            host.style.minWidth = "0"
            meta.insertAdjacentElement("afterend", host)
            const bar = native.cloneNode(true) as HTMLElement
            bar.removeAttribute("data-luci-info-open")
            bar.querySelectorAll("[data-luci-gallery-buttons]").forEach((n) => n.remove())
            bar.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"))
            const set = (sel: string, text: string) => {
                const el = bar.querySelector(sel + " p")
                if (el) el.textContent = text
            }
            set('[data-framer-name="TItle"]', "Krisna")
            set('[data-framer-name="Category"]', "Branding")
            const details = bar.querySelector('[data-framer-name="Details"]')
            const yearP = details?.lastElementChild?.querySelector("p")
            if (yearP && /\d{4}/.test(yearP.textContent || "")) yearP.textContent = "2026"
            const info = bar.querySelector('[data-framer-name="Info"] p')
            if (info) info.textContent = KRISNA_TEXT
            const slot = document.createElement("div")
            slot.dataset.luciMetaSlot = "true"
            slot.style.position = "sticky"
            slot.style.height = "45px"
            slot.style.marginBottom = "18px"
            slot.style.zIndex = "8"
            const sticky = native.parentElement
            const top = sticky ? getComputedStyle(sticky).top : "0px"
            slot.style.top = top && top !== "auto" ? top : "0px"
            bar.style.position = "absolute"
            bar.style.top = "0"
            bar.style.left = "0"
            bar.style.right = "0"
            bar.style.background = getComputedStyle(native).backgroundColor
            slot.appendChild(bar)
            host.appendChild(slot)
            setTarget(host)
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
            observer.disconnect()
            host?.remove()
            delete document.body.dataset.luciKrisnaOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <div
            data-luci-home-gallery="regular"
            style={{ display: "flex", gap: 20, width: "100%", overflowX: "auto", alignItems: "flex-start" }}
        >
            {KRISNA_ITEMS.map(([file, caption, w, h]) => (
                <article
                    key={file}
                    data-framer-name="Project Item Added Krisna"
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div data-framer-name="Content Wrapper" style={{ width: "100%", overflow: "hidden" }}>
                        <img
                            src={KRISNA_BASE + file}
                            alt={caption}
                            width={w}
                            height={h}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            style={{ display: "block", width: "100%", height: "auto", objectFit: "cover" }}
                        />
                    </div>
                    <p style={{ fontSize: 12, lineHeight: 1.3, margin: "10px 0 0", textTransform: "uppercase" }}>
                        {caption}
                    </p>
                </article>
            ))}
        </div>,
        target
    )
}

function HomeItauProject() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        if (document.body.dataset.luciItauOwner) return
        document.body.dataset.luciItauOwner = "true"
        let host: HTMLElement | null = null
        const find = () => {
            if (host?.isConnected) return
            const meta = document.querySelector<HTMLElement>("[data-luci-krisna-project]")
            const native = Array.from(
                document.querySelectorAll<HTMLElement>('[data-framer-name="Project Bar"]')
            ).find(
                (b) =>
                    !b.closest("[data-luci-meta-project],[data-luci-bormam-project],[data-luci-eubrasil-project],[data-luci-springs-project],[data-luci-krisna-project],[data-luci-home-clone]") &&
                    b.getBoundingClientRect().height > 0
            )
            if (!meta || !native) return
            host = document.createElement("div")
            host.dataset.luciItauProject = "true"
            host.style.width = "100%"
            host.style.minWidth = "0"
            meta.insertAdjacentElement("afterend", host)
            const bar = native.cloneNode(true) as HTMLElement
            bar.removeAttribute("data-luci-info-open")
            bar.querySelectorAll("[data-luci-gallery-buttons]").forEach((n) => n.remove())
            bar.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"))
            const set = (sel: string, text: string) => {
                const el = bar.querySelector(sel + " p")
                if (el) el.textContent = text
            }
            set('[data-framer-name="TItle"]', "Itaú Personnalité")
            set('[data-framer-name="Category"]', "Storyboard")
            const details = bar.querySelector('[data-framer-name="Details"]')
            const yearP = details?.lastElementChild?.querySelector("p")
            if (yearP && /\d{4}/.test(yearP.textContent || "")) {
                if (ITAU_YEAR) yearP.textContent = ITAU_YEAR
                else {
                    const last = details!.lastElementChild as HTMLElement
                    last.style.display = "none"
                    // tira a vírgula que vinha antes do ano
                    const comma = last.previousElementSibling as HTMLElement | null
                    if (comma && comma.textContent?.trim() === ",") comma.style.display = "none"
                }
            }
            const info = bar.querySelector('[data-framer-name="Info"] p')
            if (info) info.textContent = ITAU_TEXT
            const slot = document.createElement("div")
            slot.dataset.luciMetaSlot = "true"
            slot.style.position = "sticky"
            slot.style.height = "45px"
            slot.style.marginBottom = "18px"
            slot.style.zIndex = "8"
            const sticky = native.parentElement
            const top = sticky ? getComputedStyle(sticky).top : "0px"
            slot.style.top = top && top !== "auto" ? top : "0px"
            bar.style.position = "absolute"
            bar.style.top = "0"
            bar.style.left = "0"
            bar.style.right = "0"
            bar.style.background = getComputedStyle(native).backgroundColor
            slot.appendChild(bar)
            host.appendChild(slot)
            setTarget(host)
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
            observer.disconnect()
            host?.remove()
            delete document.body.dataset.luciItauOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <div
            data-luci-home-gallery="regular"
            style={{ display: "flex", gap: 20, width: "100%", overflowX: "auto", alignItems: "flex-start" }}
        >
            {ITAU_ITEMS.map(([file, caption, w, h]) => (
                <article
                    key={file}
                    data-framer-name="Project Item Added Itau"
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div data-framer-name="Content Wrapper" style={{ width: "100%", overflow: "hidden" }}>
                        <img
                            src={ITAU_BASE + file}
                            alt={caption}
                            width={w}
                            height={h}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            style={{ display: "block", width: "100%", height: "auto", objectFit: "cover" }}
                        />
                    </div>
                    <p style={{ fontSize: 12, lineHeight: 1.3, margin: "10px 0 0", textTransform: "uppercase" }}>
                        {caption}
                    </p>
                </article>
            ))}
        </div>,
        target
    )
}

function HomeBvlgariReplacement() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (
            window.location.pathname.replace(/\/$/, "") !== "" ||
            document.body.dataset.luciBvgOwner
        )
            return
        document.body.dataset.luciBvgOwner = "true"
        let host: HTMLElement | null = null,
            original: HTMLElement | null = null
        const find = () => {
            if (host?.isConnected) return
            original =
                Array.from(
                    document.querySelectorAll<HTMLElement>(
                        "[data-luci-home-gallery]"
                    )
                ).find((g) =>
                    g.textContent?.includes("BVLGARI — Pesquisa visual")
                ) || null
            if (!original) return
            original.dataset.luciBvgOld = "true"
            host = document.createElement("div")
            host.dataset.luciHomeGallery = "regular"
            host.dataset.luciBvgReplacement = "true"
            Object.assign(host.style, {
                display: "flex",
                gap: "20px",
                width: "100%",
                minWidth: "0",
                overflowX: "auto",
                alignItems: "flex-start",
            })
            original.insertAdjacentElement("afterend", host)
            setTarget(host)
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-luci-home-gallery"],
        })
        return () => {
            observer.disconnect()
            host?.remove()
            original?.removeAttribute("data-luci-bvg-old")
            delete document.body.dataset.luciBvgOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <>
            <style>{"[data-luci-bvg-old]{display:none!important}"}</style>
            {[
                "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/6t3XxJr0S3NUHnrlMq3CGH5rOpM.mp4",
                "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/7cfKh5U9AobXksQkQDj9QANXwD0.mp4",
                "https://framerusercontent.com/images/XDQWC2A4GahUgVtGPHdnQQheJE.jpg",
                "https://framerusercontent.com/images/Kxyem7l6N29Oixv4d2ctFpu2KEc.jpg?width=2160&height=2880",
                "https://framerusercontent.com/images/7CHXbdkgMzwdHjoHBB2aRiueAmk.jpg?width=1122&height=1496",
                "https://framerusercontent.com/images/PWLj0h69xRo78jEhzQovpzgqbo.jpg?width=2160&height=2880",
            ].map((src, index) => (
                <article
                    key={src}
                    data-framer-name="Project Item Added BVLGARI"
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div
                        data-framer-name="Content Wrapper"
                        style={{ width: "100%", overflow: "hidden" }}
                    >
                        {index < 2 ? (
                            <video
                                src={src}
                                aria-label={"BVLGARI — Filme " + (index + 1)}
                                muted
                                data-luci-autoplay=""
                                loop
                                playsInline
                                controls={false}
                                preload="metadata"
                                style={{
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                }}
                            />
                        ) : (
                            <img
                                src={src}
                                alt={
                                    [
                                        "",
                                        "",
                                        "BVLGARI — Boutique",
                                        "BVLGARI — Detalhe",
                                        "BVLGARI — Storyboard",
                                        "BVLGARI — Fragrâncias",
                                    ][index]
                                }
                                width={index === 4 ? 1122 : 2160}
                                height={index === 4 ? 1496 : 2880}
                                style={{
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                }}
                            />
                        )}
                    </div>
                    <p
                        style={{
                            fontSize: 12,
                            lineHeight: 1.3,
                            margin: "10px 0 0",
                            textTransform: "uppercase",
                        }}
                    >
                        {
                            [
                                "BVLGARI — Filme 01",
                                "BVLGARI — Filme 02",
                                "BVLGARI — Boutique",
                                "BVLGARI — Detalhe",
                                "BVLGARI — Storyboard",
                                "BVLGARI — Fragrâncias",
                            ][index]
                        }
                    </p>
                </article>
            ))}
        </>,
        target
    )
}

function SilentSiteMedia() {
    React.useEffect(() => {
        if (document.body.dataset.luciSilentOwner) return
        document.body.dataset.luciSilentOwner = "true"
        const silence = (media: HTMLMediaElement) => {
            if (!media.muted) media.muted = true
            if (!media.defaultMuted) media.defaultMuted = true
            if (media.volume !== 0) media.volume = 0
            if (!media.hasAttribute("muted")) media.setAttribute("muted", "")
        }
        const all = () =>
            document
                .querySelectorAll<HTMLMediaElement>("video,audio")
                .forEach(silence)
        const enforce = (e: Event) => {
            if (e.target instanceof HTMLMediaElement) silence(e.target)
        }
        all()
        const ob = new LuciObserver(all)
        ob.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["muted", "src"],
        })
        document.addEventListener("volumechange", enforce, true)
        document.addEventListener("play", enforce, true)
        document.addEventListener("loadedmetadata", enforce, true)
        return () => {
            ob.disconnect()
            document.removeEventListener("volumechange", enforce, true)
            document.removeEventListener("play", enforce, true)
            document.removeEventListener("loadedmetadata", enforce, true)
            delete document.body.dataset.luciSilentOwner
        }
    }, [])
    return null
}

function CleanVideoPresentation() {
    React.useEffect(() => {
        if (document.body.dataset.luciCleanVideoOwner) return
        document.body.dataset.luciCleanVideoOwner = "true"
        const clean = () =>
            document
                .querySelectorAll<HTMLVideoElement>("video[controls]")
                .forEach((video) => {
                    video.controls = false
                    video.removeAttribute("controls")
                })
        clean()
        const observer = new LuciObserver(clean)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["controls"],
        })
        return () => {
            observer.disconnect()
            delete document.body.dataset.luciCleanVideoOwner
        }
    }, [])
    return (
        <style>{`body[data-luci-gallery-controls] [data-framer-name="Layout Toggle"]{display:none!important}
video::-webkit-media-controls,video::-webkit-media-controls-enclosure{display:none!important}
 [data-luci-home-gallery] [data-luci-home-card] p,[data-luci-home-gallery] [data-luci-home-card] p span{font-size:10px!important;line-height:1.3!important;letter-spacing:0!important}
 [data-luci-home-gallery] [data-luci-home-card][data-luci-cropped] [data-framer-name="Content Wrapper"]{aspect-ratio:var(--luci-natural-ratio)!important;height:auto!important;overflow:hidden!important;position:relative!important}
 [data-luci-home-gallery] [data-luci-home-card][data-luci-cropped] [data-framer-name="Content Wrapper"] video,
 [data-luci-home-gallery] [data-luci-home-card][data-luci-cropped] [data-framer-name="Content Wrapper"] img{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important}
 `}</style>
    )
}

// Home: mockups novos da Orbis no fim da galeria do projeto
const HOME_ORBIS_NEW: ExtraMedia[] = [
    { src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/orbis/sm/orbis-01.jpg", caption: "Orbis — Cartões" },
    { src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/orbis/sm/orbis-02.jpg", caption: "Orbis — Ecobag" },
    { src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/orbis/sm/orbis-03.jpg", caption: "Orbis — Abrigo de ônibus" },
    { src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/orbis/sm/orbis-04.jpg", caption: "Orbis — Painéis de rua" },
    { src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/orbis/sm/orbis-05.jpg", caption: "Orbis — Painel iluminado" },
    { src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/orbis/sm/orbis-06.jpg", caption: "Orbis — Moletom" },
    { src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0f48cbb37f6d65b2298f9bb792019de616ae9a3e/orbis/sm/orbis-07.jpg", caption: "Orbis — Cartazes iluminados" },
]
type ExtraMedia = { src: string; caption: string; video?: boolean; poster?: string }
const HOME_UNNI_NEW: ExtraMedia[] = [
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/unni-unni-adesivos-02.mp4",
        poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@88bce082b19b9e68ee8b689fbaa986cf376d6c01/unni/unni-adesivos-02.jpg",
        caption: "Unni Studio — Adesivos",
        video: true,
    },
]
const HOME_BUDDEMEYER_NEW: ExtraMedia[] = [
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/buddemeyer-buddemeyer-vision.mp4",
        poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@c8adc160ed52373b85c151c8ce720ce9bee9750e/buddemeyer/buddemeyer-vision.jpg",
        caption: "Vision — Filme",
        video: true,
    },
    {
        src: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@0e50aa54f9040e2bd842ef1c1893176785597453/v/buddemeyer-buddemeyer-filme.mp4",
        poster: "https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@4767de0e7b4c9fb51eee3d9b99b6dd9f2aa575a6/buddemeyer/buddemeyer-filme.jpg",
        caption: "UltraSoft — Filme",
        video: true,
    },
]
function HomeExtraMedia(props: {
    owner: string
    match: string[]
    items: ExtraMedia[]
}) {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        const key = "luciExtra" + props.owner
        if (document.body.dataset[key]) return
        document.body.dataset[key] = "true"
        const find = () => {
            const gallery = Array.from(
                document.querySelectorAll<HTMLElement>(
                    "[data-luci-home-gallery]"
                )
            ).find((node) =>
                props.match.some((text) => node.textContent?.includes(text))
            )
            if (gallery)
                setTarget((current) =>
                    current === gallery ? current : gallery
                )
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-luci-home-gallery"],
        })
        return () => {
            observer.disconnect()
            delete document.body.dataset[key]
        }
    }, [])
    if (!target) return null
    return createPortal(
        <>
            {props.items.map((media) => (
                <article
                    key={media.src}
                    data-framer-name={"Project Item Added " + props.owner}
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div
                        data-framer-name="Content Wrapper"
                        style={{ width: "100%", overflow: "hidden" }}
                    >
                        {media.video ? (
                            <video
                                src={media.src}
                                poster={media.poster}
                                width={540}
                                height={960}
                                aria-label={media.caption}
                                muted
                                data-luci-autoplay=""
                                loop
                                playsInline
                                controls={false}
                                preload="metadata"
                                style={{
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                }}
                            />
                        ) : (
                            <img
                                src={media.src}
                                alt={media.caption}
                                width={1800}
                                height={1013}
                                loading="lazy"
                                style={{
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                }}
                            />
                        )}
                    </div>
                    <p
                        style={{
                            fontSize: 12,
                            lineHeight: 1.3,
                            margin: "10px 0 0",
                            textTransform: "uppercase",
                        }}
                    >
                        {media.caption}
                    </p>
                </article>
            ))}
        </>,
        target
    )
}

function HomeBazaarMedia() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname.replace(/\/$/, "") !== "") return
        if (document.body.dataset.luciBazaarOwner) return
        document.body.dataset.luciBazaarOwner = "true"
        const find = () => {
            const gallery = Array.from(
                document.querySelectorAll<HTMLElement>(
                    "[data-luci-home-gallery]"
                )
            ).find((node) =>
                node.textContent?.includes("Harper’s Bazaar — Capas 2025")
            )
            if (gallery)
                setTarget((current) =>
                    current === gallery ? current : gallery
                )
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-luci-home-gallery"],
        })
        return () => {
            observer.disconnect()
            delete document.body.dataset.luciBazaarOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <>
            {HOME_BAZAAR_NEW.map((media) => (
                <article
                    key={media.src}
                    data-framer-name="Project Item Added Bazaar"
                    data-luci-home-card="regular"
                    style={{ minWidth: 0, fontFamily: '"Fragment Mono", monospace' }}
                >
                    <div
                        data-framer-name="Content Wrapper"
                        style={{ width: "100%", overflow: "hidden" }}
                    >
                        {"image" in media && media.image ? (
                            <img
                                src={media.src}
                                alt={media.caption}
                                width={
                                    "width" in media ? media.width : undefined
                                }
                                height={
                                    "height" in media ? media.height : undefined
                                }
                                style={{
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                }}
                            />
                        ) : (
                            <video
                                src={media.src}
                                poster={
                                    "poster" in media ? media.poster : undefined
                                }
                                aria-label={media.caption}
                                muted
                                data-luci-autoplay=""
                                loop
                                playsInline
                                controls={false}
                                preload="metadata"
                                style={{
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                }}
                            />
                        )}
                    </div>
                    <p
                        style={{
                            fontSize: 12,
                            lineHeight: 1.3,
                            margin: "10px 0 0",
                            textTransform: "uppercase",
                        }}
                    >
                        {media.caption}
                    </p>
                </article>
            ))}
        </>,
        target
    )
}

function BritneyRemakeVideo() {
    const [target, setTarget] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (window.location.pathname !== "/playground") return
        if (document.body.dataset.luciBritneyOwner) return
        document.body.dataset.luciBritneyOwner = "true"
        const find = () => {
            const card = Array.from(
                document.querySelectorAll<HTMLElement>("[data-luci-pg-card]")
            ).find(
                (node) =>
                    node.querySelector("p")?.textContent?.trim() ===
                    "Remake Britney"
            )
            const wrapper = card?.querySelector<HTMLElement>(
                '[data-framer-name="Content Wrapper"]'
            )
            if (wrapper) {
                wrapper.dataset.luciBritneyMedia = ""
                setTarget((current) =>
                    current === wrapper ? current : wrapper
                )
            }
        }
        find()
        const observer = new LuciObserver(find)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-luci-pg-card"],
        })
        return () => {
            observer.disconnect()
            delete document.body.dataset.luciBritneyOwner
        }
    }, [])
    if (!target) return null
    return createPortal(
        <>
            <style>{`[data-luci-britney-media]>div:not(.luci-britney-video){display:none!important}[data-luci-britney-media]{display:flex!important;align-items:center;justify-content:center}[data-luci-britney-media] video{width:100%!important;height:100%!important;object-fit:contain!important}`}</style>
            <video
                className="luci-britney-video"
                src="https://cdn.jsdelivr.net/gh/lucibellelemos-commits/meustudio@eff996aa4510bf01d6722f05dd36423a6739c54e/v/D00UkTmpyi7hkwjhGDv1iNzM.mp4"
                poster="https://framerusercontent.com/images/M2UQetPruMaaECmXRqbengIWDg.jpg?width=716&height=806"
                aria-label="Remake Britney"
                data-luci-autoplay=""
                muted
                loop
                playsInline
                preload="metadata"
            />
        </>,
        target
    )
}
