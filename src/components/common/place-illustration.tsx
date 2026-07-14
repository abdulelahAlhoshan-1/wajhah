import { useId, type ReactNode } from "react"
import {
  resolveIllustrationKey,
  type IllustrationInput,
  type IllustrationKey,
} from "@/lib/illustrations"
import { cn } from "@/lib/utils"

/**
 * One editorial drawing per food category. The artwork shares a
 * restrained ink-and-pencil language: fine organic outlines, sparse
 * hatching, translucent washes, and a low center of gravity that keeps
 * the card badges clear.
 */
const GLYPHS: Record<IllustrationKey, ReactNode> = {
  burger: (
    <>
      <ellipse cx="200" cy="229" rx="116" ry="14" opacity=".16" />
      <path
        d="M116 151c5-42 39-64 84-64s79 22 84 64c-39 7-129 7-168 0Z"
        fill="currentColor"
        fillOpacity=".055"
      />
      <path
        d="M116 151c5-42 39-64 84-64s79 22 84 64c-39 7-129 7-168 0Z"
      />
      <path d="M126 163c17 8 30-6 45 2 17 9 28-8 46 1 17 9 29-5 54-1" />
      <path d="m129 171 18 17 106-1 20-16" />
      <path
        d="M124 190c9-9 18-10 31-5 13 6 24 6 38 0 13-6 25-6 38 0 14 7 27 5 45 4"
      />
      <path
        d="M121 196h158c-2 23-18 34-42 34h-74c-24 0-40-11-42-34Z"
        fill="currentColor"
        fillOpacity=".045"
      />
      <path
        d="M121 196h158c-2 23-18 34-42 34h-74c-24 0-40-11-42-34Z"
      />
      <path
        d="m154 119 8-4m21-9 7-4m22 8 8-4m20 18 8-3"
        opacity=".55"
      />
      <path
        d="m145 211 13 5m10-5 13 6m78-6-13 6m-10-6-13 7"
        opacity=".4"
      />
    </>
  ),
  pizza: (
    <>
      <ellipse cx="200" cy="162" rx="108" ry="91" opacity=".1" />
      <ellipse
        cx="200"
        cy="156"
        rx="102"
        ry="86"
        fill="currentColor"
        fillOpacity=".035"
      />
      <ellipse cx="200" cy="156" rx="102" ry="86" />
      <ellipse cx="200" cy="156" rx="90" ry="74" opacity=".7" />
      <path
        d="M200 82v148M110 156h180M133 104l134 104M267 104 133 208"
        opacity=".28"
      />
      <g fill="currentColor" fillOpacity=".07">
        <circle cx="163" cy="120" r="14" />
        <circle cx="229" cy="126" r="13" />
        <circle cx="175" cy="180" r="13" />
        <circle cx="238" cy="184" r="12" />
      </g>
      <g opacity=".75">
        <circle cx="163" cy="120" r="14" />
        <circle cx="229" cy="126" r="13" />
        <circle cx="175" cy="180" r="13" />
        <circle cx="238" cy="184" r="12" />
        <path
          d="m138 145 8-5m94 11 9-7m-48 46 7-6m-48-22 8-5"
        />
      </g>
      <path d="M105 236c54 10 136 10 190 0" opacity=".18" />
    </>
  ),
  sandwich: (
    <>
      <ellipse cx="200" cy="224" rx="119" ry="15" opacity=".14" />
      <path
        d="M103 151c12-39 43-57 92-59 49-3 84 14 102 51l-7 19-181 8Z"
        fill="currentColor"
        fillOpacity=".045"
      />
      <path
        d="M103 151c12-39 43-57 92-59 49-3 84 14 102 51l-7 19-181 8Z"
      />
      <path
        d="M109 170c20 11 31-8 50 2 18 10 28-10 47 0 18 10 31-9 48 0 14 7 24 2 36-10"
      />
      <path d="m115 181 30 14 40-10 39 10 61-22" />
      <path
        d="m118 191 28 28h102l34-35"
        fill="currentColor"
        fillOpacity=".04"
      />
      <path d="m118 191 28 28h102l34-35" />
      <path
        d="m146 116 21-6m9 28 25-7m18-20 22-3m12 25 15-3"
        opacity=".4"
      />
      <path
        d="m154 202 14 5m28-9 15 7m26-6 11 5"
        opacity=".42"
      />
    </>
  ),
  shawarma: (
    <>
      <ellipse cx="200" cy="229" rx="111" ry="14" opacity=".14" />
      <g transform="rotate(-7 198 162)">
        <path
          d="M145 89c37-13 74-10 105 5l-17 126c-19 13-42 15-67 3Z"
          fill="currentColor"
          fillOpacity=".045"
        />
        <path
          d="M145 89c37-13 74-10 105 5l-17 126c-19 13-42 15-67 3Z"
        />
        <path d="M145 89c29 18 67 20 105 5" />
        <path
          d="M153 119c26 14 57 16 91 5M157 151c24 12 51 14 83 4M161 184c22 9 46 10 75 2"
        />
        <path
          d="m169 107 12 11m12-7 10 12m13-8 11 11m-52 24 12 11m15-7 11 10m-38 24 12 11m14-8 10 11"
          opacity=".45"
        />
      </g>
      <path d="m269 126 17-18m-11 29 21-7m-24 20 20 5" opacity=".42" />
    </>
  ),
  mexican: (
    <>
      <ellipse cx="201" cy="224" rx="118" ry="14" opacity=".13" />
      <path
        d="M97 203c23-68 60-101 106-101 45 0 80 34 101 101-60 13-147 13-207 0Z"
        fill="currentColor"
        fillOpacity=".045"
      />
      <path
        d="M97 203c23-68 60-101 106-101 45 0 80 34 101 101-60 13-147 13-207 0Z"
      />
      <path
        d="M119 190c15-18 28-15 42-1 14-29 32-33 51-4 16-21 33-20 48 1 10-12 20-12 29 1"
      />
      <path
        d="M129 169c11-12 21-14 31-5m11-12c9-11 19-11 29-2m18 5c11-10 22-7 31 5"
      />
      <path
        d="m145 135 10 7m24-19 7 11m30-8 6 10m24 1-7 10"
        opacity=".5"
      />
      <path d="M116 210c50 8 118 8 169 0" opacity=".3" />
    </>
  ),
  steak: (
    <>
      <path
        d="m82 202 37-116 207 29-38 116Z"
        fill="currentColor"
        fillOpacity=".035"
      />
      <path d="m82 202 37-116 207 29-38 116Z" />
      <path d="m105 213 2 15m193-1 5 13" opacity=".5" />
      <path
        d="M130 157c2-40 40-58 82-47 39 10 69 38 57 69-12 32-61 45-102 30-31-11-39-30-37-52Z"
        fill="currentColor"
        fillOpacity=".06"
      />
      <path
        d="M130 157c2-40 40-58 82-47 39 10 69 38 57 69-12 32-61 45-102 30-31-11-39-30-37-52Z"
      />
      <path
        d="M149 157c10-25 39-34 65-24 27 10 39 29 31 46-9 20-40 27-65 17-25-9-39-22-31-39Z"
        opacity=".32"
      />
      <path
        d="m153 128 56 76m-30-88 54 77m-20-69 38 53"
        opacity=".46"
      />
      <path
        d="m279 147 12-7m-15 19 17-2m-20 16 14 5"
        opacity=".55"
      />
    </>
  ),
  japanese: (
    <>
      <rect
        x="83"
        y="102"
        width="234"
        height="126"
        rx="42"
        fill="currentColor"
        fillOpacity=".025"
      />
      <rect x="83" y="102" width="234" height="126" rx="42" />
      <path
        d="M113 177c0-28 21-47 48-47s48 19 48 47-21 43-48 43-48-15-48-43Z"
        fill="currentColor"
        fillOpacity=".05"
      />
      <path
        d="M113 177c0-28 21-47 48-47s48 19 48 47-21 43-48 43-48-15-48-43Z"
      />
      <path
        d="M121 162c25 8 55 8 80 0M121 183c26 8 54 8 80 0"
        opacity=".5"
      />
      <ellipse cx="249" cy="151" rx="29" ry="23" />
      <path d="M220 151v34c0 14 13 23 29 23s29-9 29-23v-34" />
      <ellipse cx="249" cy="151" rx="15" ry="11" opacity=".55" />
      <path d="m258 119 48-59m-34 66 48-59" />
      <path
        d="m138 146 12 12m16-17 11 13m-30 36 13 11m16-13 11 10"
        opacity=".38"
      />
    </>
  ),
  saudi: (
    <>
      <ellipse cx="200" cy="216" rx="124" ry="24" opacity=".08" />
      <ellipse
        cx="200"
        cy="201"
        rx="119"
        ry="31"
        fill="currentColor"
        fillOpacity=".035"
      />
      <ellipse cx="200" cy="201" rx="119" ry="31" />
      <path
        d="M104 195c16-47 51-74 96-74s80 27 96 74c-49 17-143 17-192 0Z"
        fill="currentColor"
        fillOpacity=".045"
      />
      <path
        d="M104 195c16-47 51-74 96-74s80 27 96 74c-49 17-143 17-192 0Z"
      />
      <path
        d="M164 158c8-27 30-43 54-33 21 9 30 30 18 49-11 17-39 22-58 12"
      />
      <path
        d="m137 181 7-5m14 13 8-6m80-4 8-5m-62 19 7-6m68 1 6-4"
        opacity=".55"
      />
      <path d="M122 204c48 9 108 9 156 0" opacity=".3" />
      <path
        d="m88 145 16-4m-12-10 14 2m205 10-16-4m12-10-14 2"
        opacity=".34"
      />
    </>
  ),
  rice: (
    <>
      <ellipse cx="196" cy="225" rx="112" ry="13" opacity=".14" />
      <path
        d="M98 151h201c-7 50-38 78-98 78-62 0-96-28-103-78Z"
        fill="currentColor"
        fillOpacity=".04"
      />
      <path d="M98 151h201c-7 50-38 78-98 78-62 0-96-28-103-78Z" />
      <path d="M111 149c13-35 45-55 89-55 43 0 76 20 87 55" />
      <path
        d="m132 132 8-7m13 14 9-9m13-5 7-8m16 20 9-8m14-8 7-8m15 24 10-9m15 6 7-7"
        opacity=".58"
      />
      <path
        d="M123 174c48 11 106 11 152 0M143 199c37 7 77 7 114 0"
        opacity=".3"
      />
      <path
        d="M264 110c18-15 31-39 37-71m-36 71c5 9 16 11 24 5 8-7 9-18 1-25"
      />
    </>
  ),
  healthy: (
    <>
      <ellipse cx="200" cy="226" rx="113" ry="13" opacity=".14" />
      <path
        d="M93 149h214c-9 54-45 82-107 82S102 203 93 149Z"
        fill="currentColor"
        fillOpacity=".035"
      />
      <path d="M93 149h214c-9 54-45 82-107 82S102 203 93 149Z" />
      <path
        d="M107 149c12-29 33-43 61-43 16 0 27 6 34 17 12-24 31-36 55-28 21 7 33 25 36 54"
      />
      <path
        d="M126 140c10-19 25-26 42-23 16 4 25 16 28 32"
        opacity=".55"
      />
      <path
        d="M216 124c9-18 28-25 44-17 16 9 20 28 10 42"
        opacity=".55"
      />
      <path d="M202 123c-9-20-3-36 17-47-1 21-6 37-17 47Z" />
      <circle cx="151" cy="137" r="7" />
      <circle cx="241" cy="136" r="6" />
      <path
        d="m119 177 15 6m16 8 17 4m73-6 17-7m-61 21 14 2"
        opacity=".36"
      />
    </>
  ),
  breakfast: (
    <>
      <ellipse cx="184" cy="182" rx="107" ry="54" opacity=".07" />
      <ellipse
        cx="184"
        cy="173"
        rx="101"
        ry="67"
        fill="currentColor"
        fillOpacity=".025"
      />
      <ellipse cx="184" cy="173" rx="101" ry="67" />
      <path
        d="m111 181 24-56 63 15-22 58Z"
        fill="currentColor"
        fillOpacity=".05"
      />
      <path d="m111 181 24-56 63 15-22 58Z" />
      <path d="m127 167 48 12m-41-30 49 12" opacity=".42" />
      <path
        d="M181 172c7-26 33-42 56-27 20 13 17 40-3 51-24 14-59 1-53-24Z"
      />
      <circle
        cx="215"
        cy="169"
        r="15"
        fill="currentColor"
        fillOpacity=".07"
      />
      <circle cx="215" cy="169" r="15" />
      <path
        d="M278 128h33v56c0 17-10 27-25 27s-25-10-25-27v-39"
      />
      <path d="M311 144c18 0 22 27 0 31" />
      <path
        d="M270 118c5-8 5-15 0-22m18 22c5-8 5-15 0-22"
        opacity=".42"
      />
    </>
  ),
  chocolate: (
    <>
      <ellipse cx="197" cy="224" rx="114" ry="13" opacity=".13" />
      <g transform="rotate(-7 170 163)">
        <rect
          x="92"
          y="102"
          width="157"
          height="119"
          rx="8"
          fill="currentColor"
          fillOpacity=".045"
        />
        <rect x="92" y="102" width="157" height="119" rx="8" />
        <path
          d="M131 102v119m39-119v119m39-119v119M92 142h157M92 182h157"
        />
        <path
          d="m102 112 19 20m20-20 19 20m20-20 19 20m20-20 19 20"
          opacity=".24"
        />
      </g>
      <path
        d="m236 158 72 17-15 59-73-18Z"
        fill="currentColor"
        fillOpacity=".055"
      />
      <path d="m236 158 72 17-15 59-73-18Z" />
      <path
        d="m250 162-14 62m37-55-14 62m-31-41 72 17"
        opacity=".75"
      />
      <path
        d="m85 215-11 8m240-74 13-7m-7 24 16 1"
        opacity=".35"
      />
    </>
  ),
  gelato: (
    <>
      <ellipse cx="202" cy="232" rx="91" ry="12" opacity=".14" />
      <path
        d="M154 149h96l-12 71c-2 11-11 17-22 17h-28c-11 0-20-6-22-17Z"
        fill="currentColor"
        fillOpacity=".04"
      />
      <path
        d="M154 149h96l-12 71c-2 11-11 17-22 17h-28c-11 0-20-6-22-17Z"
      />
      <path
        d="M166 181c22 8 50 8 72 0M170 207c20 7 43 7 64 0"
        opacity=".36"
      />
      <circle
        cx="175"
        cy="132"
        r="35"
        fill="currentColor"
        fillOpacity=".045"
      />
      <circle cx="175" cy="132" r="35" />
      <circle
        cx="218"
        cy="125"
        r="39"
        fill="currentColor"
        fillOpacity=".055"
      />
      <circle cx="218" cy="125" r="39" />
      <path d="m226 91 36-50 14 11-35 50" />
      <path
        d="m251 57 13 10m-21 1 13 10m-21 1 13 10"
        opacity=".42"
      />
      <path
        d="m160 125 13-8m36-8 15-8m-7 30 17-7"
        opacity=".46"
      />
    </>
  ),
  dessert: (
    <>
      <ellipse cx="201" cy="226" rx="115" ry="13" opacity=".14" />
      <path d="M93 217c61 8 153 8 215 0" />
      <path
        d="M128 203 162 95h78l37 108Z"
        fill="currentColor"
        fillOpacity=".045"
      />
      <path d="M128 203 162 95h78l37 108Z" />
      <path d="M145 151h113M136 180h132M156 119h93" />
      <path
        d="M153 151c10-11 20-11 30 0 11-11 21-11 32 0 11-11 21-11 32 0M141 180c13-10 26-10 39 0 14-10 27-10 41 0 13-10 27-10 40 0"
        opacity=".45"
      />
      <path d="M175 94c2-19 17-29 31-18 13-18 34-4 28 19" />
      <path d="M205 76c-5-14-1-25 13-31" opacity=".6" />
      <circle
        cx="205"
        cy="75"
        r="7"
        fill="currentColor"
        fillOpacity=".08"
      />
    </>
  ),
  coffee: (
    <>
      <ellipse cx="190" cy="221" rx="111" ry="16" opacity=".14" />
      <ellipse cx="188" cy="211" rx="101" ry="23" />
      <path
        d="M120 113h143v62c0 30-24 48-65 48s-69-18-72-48Z"
        fill="currentColor"
        fillOpacity=".035"
      />
      <path d="M120 113h143v62c0 30-24 48-65 48s-69-18-72-48Z" />
      <ellipse cx="191" cy="115" rx="72" ry="25" />
      <ellipse
        cx="191"
        cy="115"
        rx="59"
        ry="18"
        fill="currentColor"
        fillOpacity=".065"
      />
      <ellipse cx="191" cy="115" rx="59" ry="18" />
      <path
        d="M171 115c14-17 35-15 39-1-3 14-20 17-29 6 11 0 21-5 29-14"
        opacity=".7"
      />
      <path d="M263 134c54-8 57 61 5 62" />
      <path d="M265 150c28-4 28 30 3 31" opacity=".6" />
      <path
        d="M160 78c-9-15 9-24 0-40m35 39c-9-15 9-24 0-40m35 43c-9-15 9-24 0-40"
        opacity=".42"
      />
      <path
        d="M302 205c-9-14 3-25 15-23 10 12 2 26-15 23Zm-8 14c9-13 23-7 24 5-10 10-24 4-24-5Z"
      />
    </>
  ),
  fineDining: (
    <>
      <ellipse cx="200" cy="164" rx="102" ry="82" opacity=".055" />
      <ellipse
        cx="200"
        cy="157"
        rx="94"
        ry="79"
        fill="currentColor"
        fillOpacity=".02"
      />
      <ellipse cx="200" cy="157" rx="94" ry="79" />
      <ellipse cx="200" cy="157" rx="70" ry="56" opacity=".55" />
      <path
        d="M157 165c13-29 34-40 58-31 21 8 32 26 28 45-26 13-59 11-86-14Z"
        fill="currentColor"
        fillOpacity=".055"
      />
      <path
        d="M157 165c13-29 34-40 58-31 21 8 32 26 28 45-26 13-59 11-86-14Z"
      />
      <path
        d="M175 151c14 6 30 7 45 1m-34 22c14 5 27 5 40 1"
        opacity=".42"
      />
      <path
        d="M225 133c-4-27 8-45 35-52-4 26-15 44-35 52Zm2-4c16-16 32-25 48-27"
      />
      <path
        d="M76 93v130m-9-130v36m9-36v36m9-36v36m239-36c-18 0-23 13-23 32v98"
      />
    </>
  ),
}

interface PlaceIllustrationProps extends IllustrationInput {
  className?: string
}

/**
 * Renders the shared category artwork on a softly textured, warm
 * monochrome ground. Purely decorative (the place name is always
 * rendered as real text alongside it), so it's marked `aria-hidden`.
 */
export function PlaceIllustration({
  category,
  cuisine,
  type,
  className,
}: PlaceIllustrationProps) {
  const gradientId = useId()
  const glowId = useId()
  const paperId = useId()
  const key = resolveIllustrationKey({ category, cuisine, type })

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("text-muted-foreground/80 block size-full", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop
            offset="0%"
            className="text-accent"
            stopColor="currentColor"
          />
          <stop
            offset="58%"
            className="text-muted"
            stopColor="currentColor"
          />
          <stop
            offset="100%"
            className="text-secondary"
            stopColor="currentColor"
          />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="39%" r="62%">
          <stop offset="0%" stopColor="white" stopOpacity=".58" />
          <stop offset="72%" stopColor="white" stopOpacity=".08" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <pattern
          id={paperId}
          width="17"
          height="17"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(8)"
        >
          <path
            d="M0 2h17M0 13h17"
            stroke="currentColor"
            strokeWidth=".35"
          />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${gradientId})`} />
      <rect width="400" height="300" fill={`url(#${glowId})`} />
      <rect
        width="400"
        height="300"
        fill={`url(#${paperId})`}
        opacity=".055"
      />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth=".7"
        opacity=".11"
      >
        <path d="M-25 253c67-45 133-48 199-10s134 38 251-32" />
        <path d="M-31 265c72-45 139-47 203-10s135 37 260-33" />
        <path d="M-37 277c76-43 144-44 207-9s136 36 269-34" />
      </g>
      <g
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {GLYPHS[key]}
      </g>
    </svg>
  )
}
