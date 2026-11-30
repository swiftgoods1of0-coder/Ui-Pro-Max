import { Link } from '@remix-run/react'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import LuxuryButton from '@/components/ui/LuxuryButton'
import MagneticElement from '@/components/ui/MagneticElement'
import { use3DTilt } from '@/hooks/use3DTilt'

interface SectionProduct {
  id: string
  title: string
  handle: string
  price: string
  compareAtPrice?: string
  image: string
  images?: string[]
  category?: string
  isNew?: boolean
  isFeatured?: boolean
}

interface HolidayArrivalsProps {
  products: SectionProduct[]
}

const SNOWFLAKES = [
  // ── Layer 1: large white flakes (front layer) ──
  { left: '3%',  size: 16, delay: '0s',    dur: '10s', drift: '35px',  opacity: 0.32, color: '#ffffff' },
  { left: '11%', size: 13, delay: '2.5s',  dur: '9s',  drift: '-30px', opacity: 0.28, color: '#ffffff' },
  { left: '19%', size: 15, delay: '5.0s',  dur: '11s', drift: '50px',  opacity: 0.3,  color: '#ffffff' },
  { left: '28%', size: 12, delay: '1.0s',  dur: '10s', drift: '-40px', opacity: 0.26, color: '#ffffff' },
  { left: '36%', size: 14, delay: '7.5s',  dur: '12s', drift: '25px',  opacity: 0.3,  color: '#ffffff' },
  { left: '44%', size: 13, delay: '3.5s',  dur: '9s',  drift: '-45px', opacity: 0.28, color: '#ffffff' },
  { left: '53%', size: 15, delay: '0.5s',  dur: '11s', drift: '55px',  opacity: 0.3,  color: '#ffffff' },
  { left: '61%', size: 11, delay: '6.0s',  dur: '10s', drift: '-25px', opacity: 0.26, color: '#ffffff' },
  { left: '69%', size: 14, delay: '2.0s',  dur: '11s', drift: '40px',  opacity: 0.3,  color: '#ffffff' },
  { left: '77%', size: 12, delay: '4.5s',  dur: '10s', drift: '-50px', opacity: 0.28, color: '#ffffff' },
  { left: '85%', size: 15, delay: '1.5s',  dur: '9s',  drift: '30px',  opacity: 0.3,  color: '#ffffff' },
  { left: '93%', size: 13, delay: '8.0s',  dur: '12s', drift: '-35px', opacity: 0.26, color: '#ffffff' },
  // ── Layer 2: medium white flakes ──
  { left: '7%',  size: 9,  delay: '3.0s',  dur: '13s', drift: '45px',  opacity: 0.22, color: '#ffffff' },
  { left: '15%', size: 7,  delay: '0.8s',  dur: '11s', drift: '-20px', opacity: 0.18, color: '#ffffff' },
  { left: '24%', size: 8,  delay: '5.5s',  dur: '12s', drift: '30px',  opacity: 0.2,  color: '#ffffff' },
  { left: '33%', size: 10, delay: '9.0s',  dur: '14s', drift: '-55px', opacity: 0.22, color: '#ffffff' },
  { left: '41%', size: 7,  delay: '4.0s',  dur: '11s', drift: '20px',  opacity: 0.18, color: '#ffffff' },
  { left: '49%', size: 9,  delay: '1.8s',  dur: '13s', drift: '-35px', opacity: 0.2,  color: '#ffffff' },
  { left: '57%', size: 8,  delay: '7.0s',  dur: '12s', drift: '50px',  opacity: 0.22, color: '#ffffff' },
  { left: '66%', size: 10, delay: '3.3s',  dur: '11s', drift: '-25px', opacity: 0.2,  color: '#ffffff' },
  { left: '74%', size: 7,  delay: '6.5s',  dur: '14s', drift: '35px',  opacity: 0.18, color: '#ffffff' },
  { left: '82%', size: 9,  delay: '2.2s',  dur: '12s', drift: '-45px', opacity: 0.22, color: '#ffffff' },
  { left: '90%', size: 8,  delay: '4.8s',  dur: '13s', drift: '25px',  opacity: 0.2,  color: '#ffffff' },
  { left: '97%', size: 7,  delay: '0.3s',  dur: '11s', drift: '-30px', opacity: 0.18, color: '#ffffff' },
  // ── Layer 3: crimson-tinted flakes (mixed in for holiday glow) ──
  { left: '6%',  size: 11, delay: '4.2s',  dur: '10s', drift: '-40px', opacity: 0.35, color: '#ff6666' },
  { left: '20%', size: 8,  delay: '1.6s',  dur: '12s', drift: '30px',  opacity: 0.28, color: '#cc3333' },
  { left: '34%', size: 13, delay: '6.8s',  dur: '11s', drift: '-20px', opacity: 0.32, color: '#ff4444' },
  { left: '48%', size: 9,  delay: '2.9s',  dur: '10s', drift: '45px',  opacity: 0.3,  color: '#cc2222' },
  { left: '62%', size: 12, delay: '5.3s',  dur: '13s', drift: '-50px', opacity: 0.35, color: '#ff5555' },
  { left: '75%', size: 8,  delay: '0.6s',  dur: '11s', drift: '25px',  opacity: 0.28, color: '#dd3333' },
  { left: '88%', size: 11, delay: '8.5s',  dur: '10s', drift: '-35px', opacity: 0.32, color: '#ff4444' },
  // ── Layer 4: tiny distant flakes (depth / parallax feel) ──
  { left: '9%',  size: 5,  delay: '1.2s',  dur: '15s', drift: '20px',  opacity: 0.14, color: '#ffffff' },
  { left: '25%', size: 4,  delay: '3.7s',  dur: '16s', drift: '-30px', opacity: 0.12, color: '#ffffff' },
  { left: '40%', size: 5,  delay: '7.2s',  dur: '14s', drift: '40px',  opacity: 0.14, color: '#ffffff' },
  { left: '55%', size: 4,  delay: '0.9s',  dur: '15s', drift: '-15px', opacity: 0.12, color: '#ffffff' },
  { left: '70%', size: 5,  delay: '5.1s',  dur: '16s', drift: '30px',  opacity: 0.14, color: '#ffffff' },
  { left: '84%', size: 4,  delay: '2.4s',  dur: '14s', drift: '-45px', opacity: 0.12, color: '#ffffff' },
]

function ProductCard({ product, index }: { product: SectionProduct; index: number }) {
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef<HTMLElement>(null)
  const hasSecondImage = product.images && product.images.length > 1

  use3DTilt(cardRef, { maxTilt: 7, scale: 1.03, glowColor: 'rgba(140,26,26,0.15)' })

  return (
    <Link to={`/products/${product.handle}`} style={{ display: 'block' }}>
      <motion.article
        ref={cardRef}
        className="group relative flex flex-col cursor-pointer"
        style={{
          background: 'linear-gradient(145deg, #111111 0%, #0d0808 100%)',
          border: '1px solid rgba(140,26,26,0.35)',
          borderLeft: '3px solid rgba(140,26,26,0.5)',
          transition: 'border-color 0.5s ease, box-shadow 0.5s ease',
          boxShadow: '0 4px 30px rgba(0,0,0,0.5), inset 0 0 30px rgba(140,26,26,0.03)',
        }}
        whileHover={{
          borderColor: 'rgba(140,26,26,0.7)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 50px rgba(140,26,26,0.2), inset 0 0 40px rgba(140,26,26,0.06)',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image area */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '3/4', background: '#080808' }}>
          <img
            src={product.image}
            alt={product.title}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="object-contain transition-all duration-700 ease-out group-hover:scale-108"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              opacity: hovered && hasSecondImage ? 0 : 1,
              transition: 'opacity 0.6s ease, transform 0.7s ease',
              transform: hovered ? 'scale(1.08)' : 'scale(1)',
            }}
          />
          {hasSecondImage && (
            <img
              src={product.images![1]}
              alt={`${product.title} — alternate`}
              loading="lazy"
              decoding="async"
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'contain',
                opacity: hovered ? 1 : 0,
                transform: hovered ? 'scale(1.08)' : 'scale(1)',
                transition: 'opacity 0.6s ease, transform 0.7s ease',
              }}
            />
          )}

          {/* Hover overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(to top, rgba(140,26,26,0.15) 0%, transparent 60%)',
              opacity: hovered ? 1 : 0,
              transition: 'opacity 0.5s ease',
            }}
          />

          {/* Quick view CTA */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(12px)',
              transition: 'all 0.4s ease',
            }}
          >
            <button
              type="button"
              className="px-8 py-3 uppercase"
              style={{
                background: 'rgba(140,26,26,0.15)',
                border: '1px solid rgba(140,26,26,0.5)',
                color: '#F5EDD5',
                fontFamily: 'var(--font-body, Inter, sans-serif)',
                fontSize: '0.65rem',
                letterSpacing: '0.3em',
                backdropFilter: 'blur(12px)',
                fontWeight: 500,
              }}
              onClick={(e) => e.preventDefault()}
            >
              QUICK VIEW
            </button>
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            <span
              style={{
                display: 'inline-block',
                padding: '3px 10px',
                fontFamily: 'var(--font-body, Inter, sans-serif)',
                fontSize: '0.55rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, #8C1A1A 0%, #A82424 100%)',
                color: '#F5EDD5',
                fontWeight: 600,
                boxShadow: '0 2px 12px rgba(140,26,26,0.5)',
                animation: 'sg-flicker 8s ease infinite',
              }}
            >
              NEW
            </span>
            {product.isFeatured && (
              <span
                style={{
                  display: 'inline-block',
                  padding: '3px 10px',
                  fontFamily: 'var(--font-body, Inter, sans-serif)',
                  fontSize: '0.55rem',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  background: 'rgba(201,168,76,0.1)',
                  border: '1px solid rgba(201,168,76,0.3)',
                  color: '#c9a84c',
                  backdropFilter: 'blur(6px)',
                }}
              >
                LIMITED
              </span>
            )}
          </div>

          {/* Index number */}
          <div className="absolute top-4 right-4 z-10">
            <span style={{
              fontFamily: 'var(--font-body, Inter, sans-serif)',
              fontSize: '0.5rem',
              letterSpacing: '0.2em',
              color: 'rgba(140,26,26,0.5)',
              textTransform: 'uppercase',
            }}>
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Bottom shimmer line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(to right, transparent, rgba(140,26,26,0.4), rgba(201,168,76,0.3), transparent)',
              opacity: hovered ? 1 : 0.4,
              transition: 'opacity 0.5s ease',
            }}
          />
        </div>

        {/* Product info */}
        <div className="p-6 flex flex-col gap-1 flex-1" style={{ borderTop: '1px solid rgba(140,26,26,0.25)', background: 'linear-gradient(to bottom, rgba(140,26,26,0.04) 0%, transparent 40%)' }}>
          {product.category && (
            <span style={{
              fontFamily: 'var(--font-body, Inter, sans-serif)',
              fontSize: '0.55rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: '#8C1A1A',
              fontWeight: 500,
            }}>
              {product.category}
            </span>
          )}

          <h3 style={{
            fontFamily: 'var(--font-display, "Cormorant Garamond", serif)',
            fontSize: '1.4rem',
            fontStyle: 'italic',
            color: '#f5f5f5',
            marginTop: '0.25rem',
            lineHeight: 1.2,
          }}>
            {product.title}
          </h3>

          <div className="flex items-baseline gap-3 mt-2">
            <span style={{
              fontFamily: 'var(--font-impact, "Bebas Neue", sans-serif)',
              fontSize: '1.5rem',
              letterSpacing: '0.06em',
              background: 'linear-gradient(135deg, #c9a84c, #e6c870)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              ${product.price}
            </span>
            {product.compareAtPrice && (
              <span className="line-through" style={{
                fontFamily: 'var(--font-body, Inter, sans-serif)',
                fontSize: '0.875rem',
                color: '#444444',
              }}>
                ${product.compareAtPrice}
              </span>
            )}
          </div>

          <div className="mt-auto pt-5 flex items-center gap-2 overflow-hidden">
            <span
              className="transition-all duration-300 group-hover:tracking-[0.32em]"
              style={{
                fontFamily: 'var(--font-body, Inter, sans-serif)',
                fontSize: '0.6rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(140,26,26,0.7)',
              }}
            >
              View Details
            </span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2 flex-shrink-0"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
              style={{ color: '#8C1A1A' }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}

export default function HolidayArrivals({ products }: HolidayArrivalsProps) {
  if (!products.length) return null

  return (
    <section
      id="new-arrivals"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #050505 0%, #0a0404 50%, #050505 100%)',
        padding: '7rem 0',
      }}
    >
      {/* ── Snowflakes ── */}
      {SNOWFLAKES.map((s, i) => (
        <div
          key={i}
          className="absolute pointer-events-none select-none z-[2]"
          style={{
            left: s.left,
            top: '-20px',
            fontSize: s.size,
            color: s.color,
            opacity: s.opacity,
            '--snow-drift': s.drift,
            animation: `sg-snowfall ${s.dur} linear infinite ${s.delay}`,
            lineHeight: 1,
            textShadow: s.color !== '#ffffff' ? `0 0 ${s.size}px ${s.color}` : 'none',
          } as React.CSSProperties}
        >
          ❄
        </div>
      ))}

      {/* ── Diagonal shimmer sweep ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none overflow-hidden"
        style={{ opacity: 0.03 }}
      >
        <div
          style={{
            position: 'absolute', top: 0, left: 0,
            width: '30%', height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.8), transparent)',
            animation: 'sg-diagonal-shimmer 8s ease-in-out infinite 2s',
          }}
        />
      </div>

      {/* ── Crimson glows — intensified ── */}
      <div className="absolute z-[1] pointer-events-none" style={{ top: '-10%', left: '-5%', width: '55%', height: '75%', background: 'radial-gradient(ellipse at top left, rgba(140,26,26,0.22) 0%, transparent 60%)', filter: 'blur(70px)', animation: 'sg-crimson-pulse 7s ease-in-out infinite' }} />
      <div className="absolute z-[1] pointer-events-none" style={{ bottom: '-10%', right: '-5%', width: '50%', height: '65%', background: 'radial-gradient(ellipse at bottom right, rgba(140,26,26,0.2) 0%, transparent 60%)', filter: 'blur(70px)', animation: 'sg-crimson-pulse 9s ease-in-out infinite 3s' }} />
      <div className="absolute z-[1] pointer-events-none" style={{ top: '20%', left: '25%', width: '50%', height: '60%', background: 'radial-gradient(ellipse at center, rgba(140,26,26,0.1) 0%, transparent 60%)', filter: 'blur(90px)', animation: 'sg-crimson-pulse 11s ease-in-out infinite 5s' }} />
      <div className="absolute z-[1] pointer-events-none" style={{ top: '0%', right: '15%', width: '35%', height: '50%', background: 'radial-gradient(ellipse at top, rgba(140,26,26,0.14) 0%, transparent 65%)', filter: 'blur(60px)', animation: 'sg-crimson-pulse 6s ease-in-out infinite 1s' }} />
      <div className="absolute z-[1] pointer-events-none" style={{ bottom: '0%', left: '20%', width: '40%', height: '45%', background: 'radial-gradient(ellipse at bottom, rgba(140,26,26,0.12) 0%, transparent 65%)', filter: 'blur(80px)', animation: 'sg-crimson-pulse 8s ease-in-out infinite 4s' }} />
      {/* Gold accent glow */}
      <div className="absolute z-[1] pointer-events-none" style={{ top: '30%', right: '10%', width: '30%', height: '40%', background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.05) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      {/* ── Top accent lines (doubled for more weight) ── */}
      <div className="absolute top-0 left-0 right-0 z-[3]" style={{ height: '2px', background: 'linear-gradient(to right, transparent, rgba(140,26,26,0.7), rgba(201,168,76,0.5), rgba(140,26,26,0.7), transparent)' }} />
      <div className="absolute top-[2px] left-0 right-0 z-[3]" style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(140,26,26,0.25), transparent)' }} />
      {/* ── Bottom accent lines ── */}
      <div className="absolute bottom-0 left-0 right-0 z-[3]" style={{ height: '2px', background: 'linear-gradient(to right, transparent, rgba(140,26,26,0.5), rgba(201,168,76,0.3), rgba(140,26,26,0.5), transparent)' }} />
      {/* ── Left crimson edge bar ── */}
      <div className="absolute left-0 top-0 bottom-0 z-[3]" style={{ width: '3px', background: 'linear-gradient(to bottom, transparent, rgba(140,26,26,0.4) 30%, rgba(140,26,26,0.4) 70%, transparent)' }} />
      {/* ── Right crimson edge bar ── */}
      <div className="absolute right-0 top-0 bottom-0 z-[3]" style={{ width: '3px', background: 'linear-gradient(to bottom, transparent, rgba(140,26,26,0.3) 30%, rgba(140,26,26,0.3) 70%, transparent)' }} />

      {/* ── Frost texture overlay ── */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ opacity: 0.015, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.8) 2px, rgba(255,255,255,0.8) 3px)', backgroundSize: '100% 4px' }} />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">

        {/* Section header */}
        <div className="mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-4 mb-5">
            <span className="block w-10 h-px" style={{ background: 'linear-gradient(to right, transparent, #8C1A1A)' }} />
            <span style={{
              fontFamily: 'var(--font-body, Inter, sans-serif)',
              fontSize: '0.6rem',
              letterSpacing: '0.45em',
              textTransform: 'uppercase',
              color: '#c94444',
              fontWeight: 600,
              textShadow: '0 0 20px rgba(140,26,26,0.6)',
            }}>
              JUST DROPPED &nbsp;·&nbsp; HOLIDAY 2025
            </span>
            <span className="block w-10 h-px" style={{ background: 'linear-gradient(to left, transparent, #8C1A1A)' }} />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2
                className="leading-none uppercase"
                style={{
                  fontFamily: 'var(--font-impact, "Bebas Neue", sans-serif)',
                  fontSize: 'clamp(3.5rem, 8vw, 7rem)',
                  background: 'linear-gradient(135deg, #ffffff 0%, #F5EDD5 40%, #c9a84c 70%, #8C1A1A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '0.06em',
                  lineHeight: 0.9,
                }}
              >
                NEW
                <br />
                <span style={{ fontSize: '0.65em', letterSpacing: '0.12em' }}>ARRIVALS</span>
              </h2>
              <p style={{
                fontFamily: 'var(--font-display, "Cormorant Garamond", serif)',
                fontSize: 'clamp(1rem, 1.8vw, 1.3rem)',
                fontStyle: 'italic',
                color: 'rgba(245,237,213,0.55)',
                marginTop: '0.75rem',
                letterSpacing: '0.04em',
              }}>
                Vests &amp; Jackets &mdash; The Holiday Drop
              </p>
            </div>

            <div className="max-w-xs lg:text-right">
              <p style={{
                fontFamily: 'var(--font-body, Inter, sans-serif)',
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.35)',
                lineHeight: 1.75,
              }}>
                Outerwear built for the season. Warm in construction,
                refined in presence &mdash; designed to be seen.
              </p>
            </div>
          </div>
        </div>

        {/* Product grid */}
        <div
          className={`grid gap-6 mb-16 ${
            products.length === 1
              ? 'grid-cols-1 max-w-sm mx-auto'
              : products.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
              : products.length === 3
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <MagneticElement strength={0.3} radius={160}>
            <LuxuryButton variant="primary" href="/collections">
              SHOP ALL NEW ARRIVALS
            </LuxuryButton>
          </MagneticElement>
        </div>
      </div>
    </section>
  )
}
