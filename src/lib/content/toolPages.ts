import type {
  ToolArticleSection,
  ToolCrossLink,
  ToolFaqItem,
} from '@/components/landing/ToolLandingPage'

export type ToolPageSlug =
  | 'home'
  | 'speech-bubble-generator'
  | 'discord-speech-bubble-maker'
  | 'speech-bubble-gif-maker'
  | 'bottom-speech-bubble-maker'
  | 'add-speech-bubble-to-image'
  | 'no-watermark-speech-bubble'
  | 'thought-bubble-generator'
  | 'manga-speech-bubble-generator'
  | 'text-bubble-generator'
  | 'comic-speech-bubble-maker'
  | 'chat-bubble-generator'
  | 'pixel-speech-bubble-generator'
  | 'transparent-speech-bubble-png'

export interface ToolPageContent {
  slug: ToolPageSlug
  canonicalPath: string
  seoTitle: string
  metaDescription: string
  badge: string
  h1: string
  subtitle: string
  appName: string
  appDescription: string
  dropzoneHint?: string
  steps: [
    { title: string; description: string },
    { title: string; description: string },
    { title: string; description: string },
  ]
  articleSections: ToolArticleSection[]
  faqs: ToolFaqItem[]
  crossLinks: ToolCrossLink[]
}

export const TOOL_PAGES: Record<ToolPageSlug, ToolPageContent> = {
  home: {
    slug: 'home',
    canonicalPath: '/',
    seoTitle: 'Speech Bubble Meme Generator — Free Text, GIF & PNG',
    metaDescription:
      'Make speech bubble memes online free with no watermark. Create transparent Discord cutouts or add editable text bubbles to images and GIFs in your browser.',
    badge: 'FREE · NO WATERMARK · 2X PNG & ANIMATED GIF',
    h1: 'Speech Bubble Meme Generator',
    subtitle:
      'Create instant transparent Discord speech bubble cutouts or switch to Bubbles & Text to type, drag 360° tails, and export 2x PNG or GIF — free and watermark-free.',
    appName: 'SpeechMeme',
    appDescription:
      'Free online speech bubble meme generator with 8 editable vector styles, 5 fonts, up to 4 bubbles per image, 360-degree draggable tails, Discord transparent cutouts, and 2x PNG or multi-frame GIF export.',
    dropzoneHint:
      'Drop a reaction photo or animated GIF for instant transparent cutouts, or switch to Bubbles & Text to type inline.',
    steps: [
      {
        title: 'Drop or Paste Any Image or GIF',
        description:
          'Drag in a reaction photo, screenshot, or animated GIF (up to 15MB), or press Ctrl+V / Cmd+V to paste straight from your clipboard. You can also start on a blank transparent canvas.',
      },
      {
        title: 'Pick Discord Cutout or Editable Bubbles',
        description:
          'Use Discord Cutout mode for 1-click transparent top/bottom reply cutouts, or switch to Bubbles & Text to double-click and type inside up to 4 resizable bubbles with 360° draggable tails.',
      },
      {
        title: 'Export 2x PNG, Copy, or Save Discord GIF',
        description:
          'Download crisp 2x transparent PNGs, copy directly to your desktop clipboard with one click, or export single-frame and multi-frame GIFs ready to star in Discord Favorites.',
      },
    ],
    articleSections: [
      {
        heading: 'One Fast Browser Studio for Reaction Cutouts and Dialogue Memes',
        paragraphs: [
          'Most meme tools force you to choose between a rigid top-crop cutout tool and a clunky photo editor that stamps a watermark on your export. SpeechMeme combines both workflows in one zero-signup browser workspace: switch seamlessly between transparent Discord reply cutouts and full multi-bubble dialogue editing without ever losing your uploaded image or GIF.',
          'Every bubble is rendered mathematically as crisp vector SVG and exported locally via HTML5 Canvas—so your uploaded images and bubble text stay local in your browser, edges stay razor-sharp at 2x resolution, and animated GIFs keep their loop timing intact.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I export my speech bubble meme as PNG or GIF?',
        answer:
          'Export as PNG for the sharpest 2x quality, transparent stickers, Reddit posts, and desktop clipboard pasting. Export as GIF (even for still images) when you want to star the meme into your Discord GIF Favorites picker or preserve multi-frame animation.',
      },
      {
        question: 'Can I type custom text AND make blank transparent cutouts in the same studio?',
        answer:
          'Yes. Switch between Discord Cutout mode (for classic transparent top or bottom edge cutouts) and Bubbles & Text mode (to add up to 4 editable speech, thought, manga, shout, or chat bubbles) without resetting your uploaded media.',
      },
      {
        question: 'How do I move the bubble tail to point at a specific speaker?',
        answer:
          'Click any bubble on the canvas and drag the blue circular handle at the tip of the tail 360 degrees in any direction. You can also double-click inside the bubble to edit text inline or drag corner handles to resize.',
      },
      {
        question: 'Is my data safe and does SpeechMeme add watermarks?',
        answer:
          'Yes, SpeechMeme is 100% free with zero watermarks and no account required. Your uploaded images and speech-bubble text are processed locally in your browser and are not uploaded to or stored on SpeechMeme servers. Analytics, advertising, cookies, and similar identifiers may still be processed as described in our Privacy Policy.',
      },
      {
        question: 'Can I use this for commercial purposes?',
        answer:
          'Commercial use depends on the rights you hold. You are responsible for ensuring you have the necessary rights to uploaded images, text, and any third-party characters, brands, or other materials.',
      },
      {
        question: 'Can I make Discord speech bubble memes without inviting a bot like esmBot?',
        answer:
          'Yes. Upload or paste your image or GIF directly in your browser, apply a transparent cutout, and export a favorite-ready GIF or copy the PNG in seconds—no server permissions or bot commands needed.',
      },
    ],
    crossLinks: [
      {
        href: '/discord-speech-bubble-maker/',
        title: 'Discord Speech Bubble Maker',
        description:
          'Create transparent top cutouts and favorite-ready Discord GIF reaction memes.',
      },
      {
        href: '/speech-bubble-gif-maker/',
        title: 'Speech Bubble GIF Maker',
        description:
          'Add editable bubbles and transparent cutouts onto animated multi-frame GIFs.',
      },
      {
        href: '/speech-bubble-png/',
        title: '84+ Transparent Speech Bubble PNGs',
        description:
          'Download 84+ transparent speech bubble PNGs free or edit text and flip tails online.',
      },
      {
        href: '/templates/',
        title: 'Remixable Meme Templates',
        description:
          'Remix ready-made Discord reaction, animated GIF, and two-person dialogue templates.',
      },
      {
        href: '/add-speech-bubble-to-image/',
        title: 'Add Speech Bubble to Photo',
        description:
          'Upload photos or screenshots and add multi-character dialogue bubbles.',
      },
      {
        href: '/transparent-speech-bubble-png/',
        title: 'Transparent Speech Bubble PNG',
        description:
          'Customize text and tail direction on a blank alpha canvas and export PNG stickers.',
      },
      {
        href: '/no-watermark-speech-bubble/',
        title: 'No Watermark Speech Bubble',
        description:
          'Create clean, watermark-free speech bubble memes with instant browser export.',
      },
      {
        href: '/speech-bubble-generator/',
        title: 'Speech Bubble Generator',
        description:
          'Explore Classic, Thought, Manga, Shout, Whisper, Chat, Pixel, and Caption styles.',
      },
      {
        href: '/thought-bubble-generator/',
        title: 'Thought Bubble Generator',
        description:
          'Add fluffy cloud thinking bubbles with 3-dot trails to photos or transparent PNGs.',
      },
      {
        href: '/manga-speech-bubble-generator/',
        title: 'Manga Speech Bubble Generator',
        description:
          'Create sharp manga dialogue panels and spiky anime shout bursts.',
      },
      {
        href: '/text-bubble-generator/',
        title: 'Text Bubble Generator',
        description:
          'Style fonts, stroke weights, and color themes inside custom text bubbles.',
      },
      {
        href: '/comic-speech-bubble-maker/',
        title: 'Comic Speech Bubble Maker',
        description:
          'Pair spiky shout bursts, dashed whispers, and multi-character comic dialogue.',
      },
    ],
  },

  'speech-bubble-generator': {
    slug: 'speech-bubble-generator',
    canonicalPath: '/speech-bubble-generator/',
    seoTitle: 'Free Online Speech Bubble Generator — 8 Vector Styles',
    metaDescription:
      'Generate crisp vector speech bubbles online free. Mix Classic, Thought, Manga, Shout, Whisper, Chat, Pixel, and Caption styles on one canvas — PNG & GIF.',
    badge: '8 VECTOR STYLES · UP TO 4 BUBBLES · 2X PNG & GIF',
    h1: 'Online Speech Bubble Generator',
    subtitle:
      'Compare and mix 8 crisp vector bubble styles—Classic, Thought, Manga, Shout, Whisper, Chat, Pixel, and Caption—on any photo or blank transparent canvas.',
    appName: 'SpeechMeme Online Speech Bubble Generator',
    appDescription:
      'Free online vector speech bubble generator featuring 8 bubble styles (Classic, Thought, Manga, Shout, Whisper, Chat, Pixel, Caption), 5 fonts, 5 color themes, and 2x transparent PNG or GIF export.',
    dropzoneHint:
      'Pick any of the 8 vector bubble styles on the right, then drop an image or start a blank canvas.',
    steps: [
      {
        title: 'Pick Your Bubble Style or Upload Media',
        description:
          'Start immediately with the multi-bubble canvas, paste a photo or graphic (Ctrl+V), or toggle Transparent BG to generate standalone speech balloons.',
      },
      {
        title: 'Mix Up to 4 Styles, Fonts & Colors',
        description:
          'Combine a Classic oval with a Thought cloud, spiky Shout burst, or dashed Whisper bubble. Customize typography (Meme, Comic, Manga, Clean, Pixel), stroke thickness, and drag every tail 360°.',
      },
      {
        title: 'Export Razor-Sharp 2x PNG or GIF',
        description:
          'Every balloon is calculated as pure vector SVG and rasterized at high resolution on export—download a crisp PNG, copy to clipboard, or export as GIF with zero watermarks.',
      },
    ],
    articleSections: [
      {
        heading: 'Choose the Right Speech Bubble Shape for Every Tone',
        paragraphs: [
          'Before anyone reads a word, the shape of a speech balloon signals how the line is delivered. Use Classic ovals for everyday dialogue, Thought clouds with 3-dot trails for inner monologue, spiky Shout bursts for emphasis, dashed Whisper borders for quiet asides, sharp Manga frames for anime panels, Chat pills for modern messaging, Pixel boxes for 8-bit retro games, and tail-free Caption bars for narration.',
          'Unlike rigid clip-art packs or credit-gated AI generators, SpeechMeme lets you mix up to 4 different vector styles on a single canvas, re-edit text anytime, and export cleanly on both desktop and mobile browsers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What speech bubble styles are included in the generator?',
        answer:
          'You get 8 built-in vector styles: Classic Speech, Thought Cloud, Spiky Shout, Sharp Manga, Dashed Whisper, Modern Chat, 8-Bit Pixel, and Tail-Free Caption—all customizable with 5 fonts, 5 color themes, and adjustable stroke widths.',
      },
      {
        question: 'Can I mix different speech bubble styles on the same image?',
        answer:
          'Yes. Click + Add Bubble to layer up to 4 independent bubbles on one canvas—for example, pairing a spoken Classic dialogue bubble with a Thought cloud or a Shout burst.',
      },
      {
        question: 'Can I generate a standalone speech bubble with a transparent background?',
        answer:
          'Yes. Click Transparent BG below the canvas to clear the photo and export a tightly cropped transparent PNG sticker ready for PowerPoint, Canva, CapCut, Figma, or Photoshop.',
      },
      {
        question: 'Does the generator work smoothly on mobile phones?',
        answer:
          'Yes. On mobile screens, the preview canvas stays pinned near the top while style presets, text editing, fonts, and colors live in a compact bottom drawer so controls never block your bubbles.',
      },
      {
        question: 'Why do exported speech bubbles look sharper than resized clipart PNGs?',
        answer:
          'SpeechMeme generates every bubble shape mathematically as vector SVG paths and renders them at 2x resolution onto an offscreen HTML5 Canvas, eliminating jagged edges and compression halos.',
      },
    ],
    crossLinks: [
      {
        href: '/thought-bubble-generator/',
        title: 'Thought Bubble Generator',
        description:
          'Fluffy cloud thinking bubbles with 360° draggable 3-dot trails.',
      },
      {
        href: '/comic-speech-bubble-maker/',
        title: 'Comic Speech Bubble Maker',
        description:
          'Pair spiky shout bursts, dashed whispers, and multi-character comic panels.',
      },
      {
        href: '/manga-speech-bubble-generator/',
        title: 'Manga Speech Bubble Generator',
        description:
          'High-contrast black-and-white manga frames and spiky anime shout bursts.',
      },
      {
        href: '/pixel-speech-bubble-generator/',
        title: 'Pixel Speech Bubble Generator',
        description:
          'Authentic stepped 8-bit RPG text boxes for gaming screenshots and overlays.',
      },
    ],
  },

  'discord-speech-bubble-maker': {
    slug: 'discord-speech-bubble-maker',
    canonicalPath: '/discord-speech-bubble-maker/',
    seoTitle: 'Discord Speech Bubble Maker — Cutout & Favorite GIF',
    metaDescription:
      'Make transparent Discord speech bubble cutouts for dark & light mode. Export favorite-ready GIFs or copy 2x PNGs free with no bot, no signup, no watermark.',
    badge: 'DISCORD CUTOUT · TRUE ALPHA · FAVORITE-READY GIF',
    h1: 'Discord Speech Bubble Maker',
    subtitle:
      'Carve a true transparent top speech bubble cutout into any image or GIF, preview cleanly on a transparent grid, and export a favorite-ready GIF in seconds.',
    appName: 'SpeechMeme Discord Speech Bubble Maker',
    appDescription:
      'Create transparent Discord top, bottom, and dual speech bubble cutouts for images and animated GIFs. Export favorite-ready GIFs under 10MB or 2x PNGs locally with no bot or watermark.',
    dropzoneHint:
      'Instant centered transparent cutout built for Discord Dark Mode & GIF Favorites.',
    steps: [
      {
        title: 'Drop or Paste Your Reaction Image or GIF',
        description:
          'Upload a reaction photo, screenshot, or animated GIF (up to 15MB)—or press Ctrl+V to paste straight from Discord or your clipboard.',
      },
      {
        title: 'Tune Cutout Shape, Tail & Transparency',
        description:
          'Choose Cut-out (Transparent) so the top edge blends seamlessly into Discord Dark and Light themes. Adjust tail position (Left, Center, Right), shape (Rounded or Boxy), and depth (Slim, Normal, Big) with live canvas preview.',
      },
      {
        title: 'Export Discord GIF & Star It Into Favorites',
        description:
          'Click Export Discord GIF (keeps full multi-frame animation or converts still images into a lightweight single-frame .gif), send it in any DM or server, hover over it, and click the Star icon to save it forever in your Discord GIF picker.',
      },
    ],
    articleSections: [
      {
        heading: 'Built for Discord Dark Mode, GIF Favorites, and Zero Bot Friction',
        paragraphs: [
          'The classic Discord speech bubble roast only works when the top cutout blends invisibly into the chat background so the tail points straight up at the message above yours. Solid white cutouts break the illusion in Discord Dark Mode, and inviting bots like esmBot or Assyst is not possible in DMs or servers where you lack admin permissions.',
          'SpeechMeme carves a true alpha transparent cutout locally in your browser and exports under Discord\'s 10MB free attachment limit—supporting up to 4 editable bubbles, 8 vector styles, and multi-frame animated GIFs with no watermark.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why should I export as GIF instead of PNG for Discord?',
        answer:
          'Discord only lets you click the Star (Favorite) icon on .gif files so they appear in your quick GIF picker across every server and DM. Exporting a still photo as a single-frame GIF unlocks the favorite star immediately while keeping the transparent top cutout.',
      },
      {
        question: 'Why does a transparent PNG sometimes turn white on Discord mobile?',
        answer:
          'Mobile galleries (especially iOS Photos and Android auto-compression) often convert PNG uploads to opaque JPGs, turning the transparent cutout solid white. To avoid this, export as Discord GIF from SpeechMeme, or upload the PNG via your phone\'s Files app with Discord\'s low-quality image mode turned off.',
      },
      {
        question: 'Should I choose Transparent Cut-out or Classic White for Discord?',
        answer:
          'Always pick Cut-out (Transparent) for Discord so the cutout automatically matches Dark, Ash, Onyx, and Light themes. Use Classic (White + Border) only if you want a visible white comic top bar for social feeds or light-background posts.',
      },
      {
        question: 'Will my exported speech bubble GIF fit Discord\'s 10MB free upload limit?',
        answer:
          'Yes. Still-image Discord GIFs are typically a few hundred kilobytes, and animated GIFs are automatically optimized (<=480px wide, <=15fps, <=60 frames) so they stay comfortably under Discord\'s 10MB free attachment limit without Nitro.',
      },
      {
        question: 'Can I add text inside the bubble or make a bottom cutout for Discord too?',
        answer:
          'Yes. Switch to Bubbles & Text to add editable captions (up to 4 bubbles) on top of your meme, or select Bottom / Both under Placement (or open our dedicated Bottom Speech Bubble Maker) for upside-down reply memes.',
      },
    ],
    crossLinks: [
      {
        href: '/speech-bubble-gif-maker/',
        title: 'Speech Bubble GIF Maker',
        description:
          'Add editable bubbles or transparent cutouts onto multi-frame animated GIFs.',
      },
      {
        href: '/bottom-speech-bubble-maker/',
        title: 'Bottom Speech Bubble Maker',
        description:
          'Inverted transparent cutouts on the bottom edge or both top and bottom.',
      },
      {
        href: '/templates/',
        title: 'Discord Reaction Meme Templates',
        description:
          'Remix ready-made Discord cutout and dialogue templates with zero watermarks.',
      },
      {
        href: '/transparent-speech-bubble-png/',
        title: 'Transparent PNG Studio',
        description:
          'Design custom alpha-channel speech bubble stickers with 360° draggable tails.',
      },
    ],
  },

  'speech-bubble-gif-maker': {
    slug: 'speech-bubble-gif-maker',
    canonicalPath: '/speech-bubble-gif-maker/',
    seoTitle: 'Speech Bubble GIF Maker — Add Bubbles to Animated GIFs',
    metaDescription:
      'Add editable speech bubbles or transparent Discord cutouts to animated multi-frame GIFs online free. Preserves looping, stays under 10MB, and no watermark.',
    badge: 'MULTI-FRAME ANIMATED GIF · AUTO ≤10MB · NO WATERMARK',
    h1: 'Speech Bubble GIF Maker',
    subtitle:
      'Add editable speech bubbles, custom captions, or transparent Discord cutouts to animated multi-frame GIFs—rendered locally in your browser with zero watermarks.',
    appName: 'SpeechMeme Speech Bubble GIF Maker',
    appDescription:
      'Multi-frame animated speech bubble GIF maker with client-side decode and encode, preserving loop timing, 1-bit transparent Discord cutouts, and auto <=10MB optimization.',
    dropzoneHint:
      'Upload or paste any animated GIF (≤15MB). Every frame keeps moving and exports ≤10MB.',
    steps: [
      {
        title: 'Upload or Paste Any Animated GIF',
        description:
          'Drop any animated GIF up to 15MB into the studio—or press Ctrl+V to paste a GIF or reaction image from your clipboard. You can also start on a blank transparent canvas.',
      },
      {
        title: 'Pause Frames & Place Bubbles or Cutouts',
        description:
          'Pause or play the animation while adding up to 4 editable speech, thought, or manga bubbles, dragging 360° tails, or switching to Discord Cutout mode for a transparent animated top edge.',
      },
      {
        title: 'Export Your Optimized Looping GIF',
        description:
          'SpeechMeme decodes and re-encodes every frame directly in your browser (auto-optimized to ≤480px width, ≤15fps, and ≤60 frames) so your animated GIF loops smoothly and stays under Discord\'s 10MB limit.',
      },
    ],
    articleSections: [
      {
        heading: 'Keep Every Frame Moving—No Frozen Still Images or 360px Paywalls',
        paragraphs: [
          'Many online speech bubble editors flatten uploaded GIFs into a single frozen frame, shrink your animation down to blurry 360×360 pixels, or stamp a watermark across the corner unless you pay monthly.',
          'SpeechMeme runs a true client-side GIF decode-and-encode pipeline right inside your browser tab. Every frame receives crisp vector speech bubbles or a 1-bit transparent Discord cutout while preserving your GIF\'s original loop rhythm—making it the fastest free alternative to manual frame-by-frame compositing in Ezgif or Photoshop.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does SpeechMeme preserve multi-frame GIF animation instead of freezing it?',
        answer:
          'Yes. SpeechMeme decompresses every frame of your uploaded GIF, composites your speech bubbles or transparent cutout onto each frame, and re-encodes a smooth looping .gif while preserving overall playback speed.',
      },
      {
        question: 'Will my animated speech bubble GIF stay under Discord\'s 10MB upload limit?',
        answer:
          'Yes. Our built-in guardrail automatically scales wide GIFs to <=480px, caps frame rate at <=15fps (<=60 frames with merged delays so timing stays natural), and auto-optimizes palette size if an export nears 9.5MB—keeping it comfortably under Discord\'s 10MB free cap.',
      },
      {
        question: 'Can I add a transparent Discord Cutout onto an animated GIF?',
        answer:
          'Yes. Switch to Discord Cutout mode with Cut-out (Transparent) selected. Our encoder preserves the 1-bit alpha channel on every frame so the top cutout blends cleanly into Discord Dark Mode while the meme plays.',
      },
      {
        question: 'Are my uploaded GIFs sent to a remote server for rendering?',
        answer:
          'No. All GIF decoding, canvas compositing, and re-encoding happen locally in your browser, which means fast rendering and complete privacy.',
      },
      {
        question: 'Can I also convert a still JPG or PNG into a single-frame GIF?',
        answer:
          'Yes. Drop any static PNG, JPG, or WebP image and click Export Discord GIF to generate a lightweight single-frame .gif that you can star into Discord Favorites.',
      },
    ],
    crossLinks: [
      {
        href: '/discord-speech-bubble-maker/',
        title: 'Discord Speech Bubble Maker',
        description:
          'Instant top cutouts and favorite-ready Discord GIFs with zero bot setup.',
      },
      {
        href: '/templates/',
        title: 'Animated GIF Meme Templates',
        description:
          'Remix ready-made reaction GIFs and dialogue formats in seconds.',
      },
      {
        href: '/thought-bubble-generator/',
        title: 'Thought Bubble Generator',
        description:
          'Put fluffy cloud thinking bubbles onto reaction images and animated GIFs.',
      },
      {
        href: '/no-watermark-speech-bubble/',
        title: 'No Watermark Speech Bubble Maker',
        description:
          'Unlimited clean 2x PNG and GIF exports with zero logos or login walls.',
      },
    ],
  },

  'bottom-speech-bubble-maker': {
    slug: 'bottom-speech-bubble-maker',
    canonicalPath: '/bottom-speech-bubble-maker/',
    seoTitle: 'Bottom Speech Bubble Maker — Inverted Meme & Cutout',
    metaDescription:
      'Create upside-down bottom speech bubble memes and dual top-and-bottom cutouts with true alpha transparency. Export Discord GIFs or 2x PNGs free, no watermark.',
    badge: 'BOTTOM & DUAL CUTOUT · TRUE ALPHA · DISCORD GIF & PNG',
    h1: 'Bottom Speech Bubble Maker',
    subtitle:
      'Carve a transparent inverted speech bubble cutout along the bottom edge—or both top and bottom—of any photo or animated GIF for Discord and group-chat replies.',
    appName: 'SpeechMeme Bottom Speech Bubble Maker',
    appDescription:
      'Create inverted bottom and dual top-and-bottom transparent speech bubble cutouts for Discord memes and animated GIFs. True RGBA alpha transparency, zero opaque white bars, and no watermark.',
    dropzoneHint:
      'Bottom inverted transparent cutout is pre-selected. Switch to Both for dual top & bottom cutouts.',
    steps: [
      {
        title: 'Drop or Paste Your Image or GIF',
        description:
          'Upload a photo, screenshot, or animated GIF (or paste with Ctrl+V). The studio opens pre-configured in Bottom Cutout mode with real alpha transparency.',
      },
      {
        title: 'Adjust Bottom Placement, Tail & Cutout Depth',
        description:
          'Keep Bottom selected to point toward the message below yours, or switch to Both for a dual top-and-bottom sandwich meme. Align the tail Left, Center, or Right and pick Slim, Normal, or Big depth so the cutout never clips your character\'s face.',
      },
      {
        title: 'Export Transparent Discord GIF or 2x PNG',
        description:
          'Download a favorite-ready Discord GIF (still or animated) or copy a transparent 2x PNG directly to your clipboard—no manual template flipping or white-background removal needed.',
      },
    ],
    articleSections: [
      {
        heading: 'True Transparent Inverted Cutouts—Zero Opaque White Bars',
        paragraphs: [
          'Most "reversed speech bubble" templates floating around meme sites are static 500×500 white blocks that force you to manually erase opaque backgrounds in Photoshop before they look right in Discord Dark Mode.',
          'SpeechMeme generates a live, pixel-clean transparent alpha cutout directly on the bottom edge of your image or GIF. Post it right above a friend\'s incoming reply—or use Top & Bottom dual placement to roast both the message above and below you at once.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How is a bottom speech bubble meme used in Discord and group chats?',
        answer:
          'While a top cutout points upward at the message above your meme, a bottom (upside-down) cutout points downward at the next message posted below yours—ideal for predicting someone\'s reply or setting up a punchline.',
      },
      {
        question: 'Does the bottom cutout have a real transparent background instead of solid white?',
        answer:
          'Yes. With Cut-out (Transparent) enabled, the bottom arch is carved out as real alpha transparency so it blends invisibly into Discord Dark Mode, Light Mode, and Telegram.',
      },
      {
        question: 'Can I put speech bubbles on BOTH the top and bottom edges of one image?',
        answer:
          'Yes. Click Both under Placement in the right-hand controls to apply simultaneous top and bottom transparent cutouts to any photo or animated GIF.',
      },
      {
        question: 'How do I keep the bottom cutout from covering my subject\'s chin or caption?',
        answer:
          'Switch Bubble Size from Normal to Slim to reduce the vertical depth of the cutout arch, and toggle Tail Position (Left, Center, Right) to keep the focal point clear.',
      },
      {
        question: 'Can I also place an upward-pointing editable text bubble below a character?',
        answer:
          'Yes. Switch to Bubbles & Text mode, drag the bubble under your subject, and pull the blue 360° tail handle straight upward toward their mouth.',
      },
    ],
    crossLinks: [
      {
        href: '/discord-speech-bubble-maker/',
        title: 'Discord Speech Bubble Maker',
        description:
          'Classic top-edge transparent cutout studio for Discord GIF Favorites.',
      },
      {
        href: '/speech-bubble-gif-maker/',
        title: 'Speech Bubble GIF Maker',
        description:
          'Keep multi-frame animated GIFs looping smoothly with cutouts or bubbles.',
      },
      {
        href: '/templates/',
        title: 'Meme Examples & Templates',
        description:
          'Browse ready-to-remix Discord reaction and dialogue templates.',
      },
      {
        href: '/speech-bubble-png/',
        title: 'Transparent Speech Bubble PNG Library',
        description:
          'Download 84+ pre-rendered transparent speech bubble PNG overlays.',
      },
    ],
  },

  'add-speech-bubble-to-image': {
    slug: 'add-speech-bubble-to-image',
    canonicalPath: '/add-speech-bubble-to-image/',
    seoTitle: 'Add Speech Bubble to Photo Online — Editable & Free',
    metaDescription:
      'Upload any photo, pet picture, or screenshot and add up to 4 editable speech bubbles with 360° draggable tails. Free, browser-private, and zero watermarks.',
    badge: 'PHOTOS & SCREENSHOTS · UP TO 4 SPEAKERS · PRIVATE IN-BROWSER',
    h1: 'Add Speech Bubble to Photo',
    subtitle:
      'Upload a JPG, PNG, or WebP photo—or paste a screenshot with Ctrl+V—place up to 4 editable dialogue bubbles, aim each tail 360°, and export a crisp 2x PNG.',
    appName: 'SpeechMeme Add Speech Bubble to Photo',
    appDescription:
      'Add up to 4 editable vector speech bubbles to photos, pet pictures, and screenshots directly in your browser with 360-degree draggable tails, zero uploads, and no watermark.',
    dropzoneHint:
      'Drop any photo or press Ctrl+V to paste a screenshot. Supports up to 4 dialogue bubbles.',
    steps: [
      {
        title: 'Upload a Photo or Paste a Screenshot',
        description:
          'Click Upload, drag in any JPG, PNG, WebP, or GIF file (up to 15MB), or press Ctrl+V / Cmd+V to drop a screenshot straight onto the canvas.',
      },
      {
        title: 'Place Up to 4 Bubbles & Aim Tails 360°',
        description:
          'Double-click any bubble to type your line, click + Add Bubble for multi-character conversations, and drag the blue tail tip toward each person, pet, or object in the shot.',
      },
      {
        title: 'Download 2x PNG or Copy to Clipboard',
        description:
          'Export a clean, high-resolution PNG (up to 2048px) with zero watermarks—or click Copy PNG on desktop to paste straight into Slack, Discord, Messages, or slides.',
      },
    ],
    articleSections: [
      {
        heading: 'Put Words in Any Photo, Pet Picture, or Screenshot in Seconds',
        paragraphs: [
          'Adding a speech bubble to a photo shouldn\'t require creating a design account, cropping out a watermark, or uploading personal family and pet pictures to a third-party server.',
          'SpeechMeme keeps your photos locally inside your browser while giving you direct-manipulation controls built for real photography: drag bubbles anywhere, resize with corner handles, swap between 8 vector styles (Classic, Thought, Shout, Whisper, Manga, Chat, Pixel, Caption), and point tails at up to 4 speakers in the same frame—even on an iPhone or Android browser.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What image formats can I upload to add a speech bubble?',
        answer:
          'You can upload JPG, JPEG, PNG, WebP, and animated GIF files up to 15MB, or paste screenshots directly from your clipboard using Ctrl+V (Windows) or Cmd+V (Mac).',
      },
      {
        question: 'Can I add multiple speech bubbles for a two-person or pet conversation?',
        answer:
          'Yes. Click + Add Bubble to add up to 4 independent bubbles on one photo. Each bubble can have its own style, font, color theme, size, and 360-degree tail direction.',
      },
      {
        question: 'How do I add a speech bubble to a photo on iPhone or Android without an app?',
        answer:
          'Open this page in Safari or Chrome, tap Choose Image or GIF to pick a photo from your camera roll, drag the bubble and tail handle with one finger, and tap Export—no app download or account required.',
      },
      {
        question: 'Are my personal photos uploaded to your servers?',
        answer:
          'No. All image loading, text rendering, and PNG/GIF exports run locally in your browser via HTML5 Canvas, and your uploaded files are not sent to or stored on SpeechMeme servers.',
      },
      {
        question: 'Will adding a speech bubble reduce my photo\'s quality?',
        answer:
          'SpeechMeme exports sharp 2x PNGs (up to 2048px on the longest edge) using crisp vector SVG bubbles, keeping both your photo and your bubble lettering clean and legible.',
      },
    ],
    crossLinks: [
      {
        href: '/thought-bubble-generator/',
        title: 'Thought Bubble Generator',
        description:
          'Great for pet photos—add scalloped clouds with 3-dot trails in seconds.',
      },
      {
        href: '/comic-speech-bubble-maker/',
        title: 'Comic Speech Bubble Maker',
        description:
          'Combine Shout bursts, Whisper bubbles, and multi-character panels.',
      },
      {
        href: '/no-watermark-speech-bubble/',
        title: 'No Watermark Speech Bubble Maker',
        description:
          'Spotless 2x PNG and GIF exports with zero logos or sign-up gates.',
      },
      {
        href: '/templates/',
        title: 'Two-Person Dialogue Templates',
        description:
          'Start from proven two-speaker layouts and swap in your own photo.',
      },
    ],
  },

  'no-watermark-speech-bubble': {
    slug: 'no-watermark-speech-bubble',
    canonicalPath: '/no-watermark-speech-bubble/',
    seoTitle: 'No Watermark Speech Bubble Maker — Free, No Sign-Up',
    metaDescription:
      'Make clean, watermark-free speech bubble memes, PNGs, and GIFs online. 100% free with zero sign-up, zero export limits, and private in-browser rendering.',
    badge: '0 WATERMARKS · 0 SIGN-UP · UNLIMITED 2X PNG & GIF',
    h1: 'No Watermark Speech Bubble Maker',
    subtitle:
      'Create and export spotless 2x PNG and animated GIF speech bubble memes in seconds—zero watermarks, zero sign-ups, zero paywalls, and 100% browser-private.',
    appName: 'SpeechMeme No Watermark Speech Bubble Maker',
    appDescription:
      '100% free, no-watermark, no-signup speech bubble meme and sticker generator with local HTML5 Canvas rendering and unlimited 2x PNG and animated GIF exports.',
    dropzoneHint:
      'Zero watermarks, zero login walls, zero server uploads. Drop an image or start blank.',
    steps: [
      {
        title: 'Open & Drop Media With Zero Account Wall',
        description:
          'Skip sign-up forms and trial pop-ups. Upload a JPG, PNG, WebP, or animated GIF—or press Ctrl+V to paste a screenshot directly into the browser studio.',
      },
      {
        title: 'Style Bubbles, Text, or Discord Cutouts',
        description:
          'Pick from 8 vector bubble styles, double-click to edit text inline, drag tails 360°, or switch to Discord Cutout mode for instant transparent reply edges.',
      },
      {
        title: 'Export Spotless PNG or GIF Files',
        description:
          'Click Download PNG, Copy PNG, or Export Discord GIF and get a clean file with zero corner logos, zero resolution caps, and zero daily export limits.',
      },
    ],
    articleSections: [
      {
        heading: 'Clean Exports Without Corner Logos, Subscriptions, or Server Uploads',
        paragraphs: [
          'Too many "free" meme generators let you spend five minutes perfecting a joke—only to stamp a corner logo onto your image, cap GIFs at 360px, or lock HD downloads behind a monthly plan.',
          'SpeechMeme is built to stay completely frictionless. Every export—whether a 2x transparent PNG sticker, a multi-bubble photo edit, or a multi-frame Discord GIF—renders locally on your own device via HTML5 Canvas with zero watermarks and zero account gates.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does SpeechMeme add any watermark to free PNG or GIF exports?',
        answer:
          'Never. Every PNG, clipboard copy, and single-frame or animated GIF exported from SpeechMeme is 100% watermark-free—no corner branding, no hidden text, and no paid tier required.',
      },
      {
        question: 'Do I need to create an account or start a free trial for full resolution?',
        answer:
          'No sign-up, login, or credit card is needed. You can open the page, edit your bubbles, and export unlimited 2x PNGs (up to 2048px) and Discord-ready GIFs immediately.',
      },
      {
        question: 'Are my photos and screenshots kept private?',
        answer:
          'Yes. All image processing and GIF encoding run locally inside your browser—your uploaded files and bubble text are never sent to or stored on SpeechMeme servers.',
      },
      {
        question: 'Can I copy a watermark-free speech bubble straight to my clipboard?',
        answer:
          'Yes. On desktop browsers, click Copy PNG to place a clean, transparent-ready image onto your clipboard and paste it directly into Discord, Slack, Reddit, or Google Slides.',
      },
      {
        question: 'Are there any daily export limits or locked bubble styles?',
        answer:
          'No. All 8 vector bubble styles, 5 fonts, 5 color themes, 360° draggable tails, and Discord Cutout controls are unlocked for unlimited free use.',
      },
    ],
    crossLinks: [
      {
        href: '/',
        title: 'Speech Bubble Meme Generator',
        description:
          'All-in-one dual-mode studio for reaction cutouts and editable dialogue memes.',
      },
      {
        href: '/discord-speech-bubble-maker/',
        title: 'Discord Speech Bubble Maker',
        description:
          'Carve true alpha top cutouts for Discord Dark Mode and GIF Favorites.',
      },
      {
        href: '/add-speech-bubble-to-image/',
        title: 'Add Speech Bubble to Photo',
        description:
          'Put up to 4 editable dialogue bubbles on personal photos and screenshots.',
      },
      {
        href: '/speech-bubble-png/',
        title: '84+ Free Transparent PNGs (No Login)',
        description:
          '1-click downloads of crisp 512px and 1024px alpha speech bubbles.',
      },
    ],
  },

  'thought-bubble-generator': {
    slug: 'thought-bubble-generator',
    canonicalPath: '/thought-bubble-generator/',
    seoTitle: 'Thought Bubble Generator — Add Thinking Bubbles Free',
    metaDescription:
      'Create fluffy cloud thought bubbles with 3-dot trails online free. Add inner-monologue bubbles to pet photos or export transparent PNGs — no watermark.',
    badge: 'CLOUD THOUGHT BUBBLES · 3-DOT TRAIL · 2X PNG & GIF',
    h1: 'Thought Bubble Generator',
    subtitle:
      'Add fluffy cloud thinking bubbles with 360° draggable 3-dot trails to pet photos, memes, or a blank transparent canvas—free, fast, and watermark-free.',
    appName: 'SpeechMeme Thought Bubble Generator',
    appDescription:
      'Free online thought bubble generator with scalloped vector cloud borders and 360-degree draggable 3-dot trails for pet photos, memes, slides, and transparent PNG exports.',
    dropzoneHint:
      'Cloud thought bubble with a 360° draggable 3-dot trail is pre-selected.',
    steps: [
      {
        title: 'Upload a Photo, Paste, or Clear Background',
        description:
          'Drop in a pet photo, meme, or comic panel (Ctrl+V works too)—or click Transparent BG to create a standalone thinking cloud sticker with zero background.',
      },
      {
        title: 'Type Inner Thoughts & Aim the 3-Dot Trail',
        description:
          'Double-click inside the cloud to write your caption, pick your font and color theme, and drag the blue tail handle 360° so the three shrinking dots lead straight to your subject\'s head.',
      },
      {
        title: 'Export Crisp 2x PNG or Animated GIF',
        description:
          'Download a razor-sharp transparent PNG, copy it straight to your clipboard, or export as a Discord-ready GIF with no sign-up and no watermarks.',
      },
    ],
    articleSections: [
      {
        heading: 'Show What Your Pet, Character, or Meme Is Really Thinking',
        paragraphs: [
          'A classic pointed balloon means spoken dialogue; a scalloped cloud with three trailing dots instantly signals an unspoken thought, daydream, or sarcastic inner monologue. Static clipart clouds lock those three dots to one side—forcing you to mirror the image and flip your text backwards.',
          'SpeechMeme generates the cloud border and 3-dot trail mathematically as crisp vector SVG, so you can drag the dot trail to any angle while keeping your typography upright, centered, and easy to read.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I point the 3-dot thought trail toward a person or pet\'s head?',
        answer:
          'Select the thought cloud on the canvas and drag the blue circular handle at the end of the trail 360 degrees in any direction. The three shrinking dots automatically re-align toward your subject without flipping your text.',
      },
      {
        question: 'Can I make a transparent thought bubble PNG without uploading a background photo?',
        answer:
          'Yes. Click Transparent BG below the canvas to switch to a blank alpha grid, customize your thought cloud and text, and export a tightly cropped transparent PNG ready for Canva, CapCut, or PowerPoint.',
      },
      {
        question: 'Can I combine a thought bubble and a spoken speech bubble on the same image?',
        answer:
          'Yes. Click + Add Bubble to layer up to 4 independent bubbles—perfect for "What they say vs. what they think" memes or classroom Think-vs-Say visuals.',
      },
      {
        question: 'Can I leave the thought cloud blank instead of typing text?',
        answer:
          'Yes—simply clear the text inside the cloud before exporting, or browse our Thought Bubble PNGs gallery (/thought-bubble-png/) for instant 1-click blank clouds.',
      },
      {
        question: 'Is this thought bubble maker free and watermark-free?',
        answer:
          'Completely free, zero watermarks, and no account required. Everything renders locally in your browser so your uploaded photos stay private.',
      },
    ],
    crossLinks: [
      {
        href: '/thought-bubble-png/',
        title: 'Browse Blank Thought Bubble PNGs',
        description:
          '1-click transparent scalloped cloud PNGs with left, center, and right 3-dot trails.',
      },
      {
        href: '/add-speech-bubble-to-image/',
        title: 'Add Speech Bubble to Photo',
        description:
          'Combine spoken and thought bubbles on pet pictures and real photos.',
      },
      {
        href: '/comic-speech-bubble-maker/',
        title: 'Comic Speech Bubble Maker',
        description:
          'Mix thought clouds with Shout bursts and dashed Whisper asides.',
      },
      {
        href: '/',
        title: 'Speech Bubble Meme Generator',
        description:
          'Switch between Discord cutouts and editable text bubbles in one studio.',
      },
    ],
  },

  'manga-speech-bubble-generator': {
    slug: 'manga-speech-bubble-generator',
    canonicalPath: '/manga-speech-bubble-generator/',
    seoTitle: 'Manga & Anime Speech Bubble Generator (Free Online)',
    metaDescription:
      'Create sharp black-and-white manga dialogue bubbles and spiky anime shout bursts online free. Add to panels or export transparent 2x PNGs — no watermark.',
    badge: 'MANGA & ANIME STYLES · SHARP INK VECTORS · 2X PNG & GIF',
    h1: 'Manga Speech Bubble Generator',
    subtitle:
      'Design sharp high-contrast manga dialogue frames, tall ovals, and spiky anime shout bursts—drop onto panels, fan art, or export as transparent 2x PNGs.',
    appName: 'SpeechMeme Manga Speech Bubble Generator',
    appDescription:
      'High-contrast vector manga and anime speech bubble generator with sharp ink dialogue frames, spiky shout bursts, bold Manga lettering, and 2x transparent PNG or animated GIF export.',
    dropzoneHint:
      'High-contrast Manga ink bubble is pre-selected. Drop a panel, anime GIF, or go blank.',
    steps: [
      {
        title: 'Drop a Manga Panel, Anime Screenshot, or Blank Canvas',
        description:
          'Upload fan art, a manga panel, or an anime GIF (Ctrl+V supported)—or toggle Transparent BG to export standalone monochrome manga balloons for Clip Studio Paint, Procreate, or Photoshop.',
      },
      {
        title: 'Pair Manga Frames With Spiky Shout Bursts',
        description:
          'Use the Manga style for crisp ink-black dialogue, add a spiky Shout burst for dramatic reactions, pick our bold Manga font, and drag 360° tails cleanly for right-to-left reading flow.',
      },
      {
        title: 'Export Crisp 2x PNG or Animated Anime GIF',
        description:
          'Download sharp 2x transparent PNGs with anti-aliased ink edges, copy to clipboard, or export looping anime reaction GIFs under 10MB for Discord.',
      },
    ],
    articleSections: [
      {
        heading: 'Authentic High-Contrast Ink Bubbles for Manga Panels, Webtoons, and Anime Edits',
        paragraphs: [
          'Western rounded pop-art balloons instantly look out of place on black-and-white manga pages or crisp anime screenshots. SpeechMeme\'s Manga studio focuses on sharp, high-contrast ink linework, narrow dialogue framing, spiky action shout bursts, and bold comic/manga lettering—all rendered as pure vector SVG so strokes stay razor-sharp at 2x export.',
          'Whether you are lettering indie webtoon panels, localizing fan-art edits, or making anime reaction memes for Discord and TikTok, you can adjust stroke weight, swap between Light and Dark themes, and position up to 4 bubbles without ever leaving your browser.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What manga and anime bubble styles can I make here?',
        answer:
          'You can pair sharp Manga dialogue frames with spiky Shout bursts, dashed Whisper lines, Thought clouds, and tail-free Caption narration boxes—all customizable with adjustable black or inverted white ink strokes.',
      },
      {
        question: 'Can I export transparent manga bubbles for Clip Studio Paint, Photoshop, or CapCut?',
        answer:
          'Yes. Click Transparent BG under the canvas to export tightly cropped 2x PNGs with real alpha transparency that drop directly into Clip Studio Paint, ibisPaint, Procreate, Photoshop, Canva, or CapCut.',
      },
      {
        question: 'Does the editor support vertical Japanese text or horizontal English manga lettering?',
        answer:
          'The live text box is optimized for horizontal lettering (ideal for English manga edits, webtoons, fan translations, and anime memes). You can also narrow any bubble\'s width and use line breaks to fit tall, slender manga dialogue ovals cleanly.',
      },
      {
        question: 'How do I keep tails from crossing in right-to-left manga panels?',
        answer:
          'Drag each bubble\'s blue 360° tail handle independently so the upper-right bubble speaks first and lower-left bubbles follow cleanly without overlapping lines.',
      },
      {
        question: 'Can I add manga speech bubbles to animated anime GIFs?',
        answer:
          'Yes. Upload any animated anime GIF (up to 15MB) and export a looping GIF with your manga dialogue or shout burst intact across every frame.',
      },
    ],
    crossLinks: [
      {
        href: '/manga-speech-bubble-png/',
        title: 'Download Blank Manga Speech Bubble PNGs',
        description:
          'Monochrome manga dialogue ovals, shout bursts, and narration boxes at 512px & 1024px.',
      },
      {
        href: '/comic-speech-bubble-maker/',
        title: 'Comic Speech Bubble Maker',
        description:
          'Western comic book dialogue, spiky shout bursts, and whisper asides.',
      },
      {
        href: '/speech-bubble-gif-maker/',
        title: 'Speech Bubble GIF Maker',
        description:
          'Overlay manga bubbles onto looping animated anime GIFs under 10MB.',
      },
      {
        href: '/pixel-speech-bubble-generator/',
        title: 'Pixel Speech Bubble Generator',
        description:
          'Retro 8-bit RPG stepped dialogue boxes for games and stream overlays.',
      },
    ],
  },

  'text-bubble-generator': {
    slug: 'text-bubble-generator',
    canonicalPath: '/text-bubble-generator/',
    seoTitle: 'Text Bubble Generator — Custom Fonts, Colors & PNG',
    metaDescription:
      'Create custom text bubbles online free with 5 fonts, 5 color themes, adjustable border stroke, and automatic word wrap. Export crisp 2x PNG or GIF files.',
    badge: '5 FONTS · 5 COLOR THEMES · AUTO WORD-WRAP · 2X PNG & GIF',
    h1: 'Text Bubble Generator',
    subtitle:
      'Type inside customizable text and quote bubbles with 5 built-in fonts, 5 color themes, automatic text fitting, and optional tail-free caption boxes—free, no watermark.',
    appName: 'SpeechMeme Text Bubble Generator',
    appDescription:
      'Customizable text and quote bubble generator featuring 5 self-hosted fonts (Meme, Comic, Manga, Clean, Pixel), 5 color themes, adjustable border strokes, auto word-wrap, and 2x PNG or GIF export.',
    dropzoneHint:
      'Classic text bubble is ready with 5 fonts, 5 color themes, and auto word-wrap.',
    steps: [
      {
        title: 'Start on a Photo or Blank Transparent Canvas',
        description:
          'Upload an image, paste a screenshot (Ctrl+V), or click Transparent BG to build a standalone text bubble sticker with no background.',
      },
      {
        title: 'Style Typography, Color Theme & Border Stroke',
        description:
          'Double-click the bubble to type your line—text wraps and fits automatically. Switch between 5 fonts (Meme, Comic, Manga, Clean, Pixel), adjust font size (14–52px), pick 5 themes (White, Dark, Yellow, Chat Blue, Clear), and dial in border stroke width or turn the tail off for clean caption boxes.',
      },
      {
        title: 'Download 2x PNG, Copy, or Export GIF',
        description:
          'Export razor-sharp 2x PNGs for thumbnails, slides, and overlays, copy straight to clipboard, or export as GIF with zero watermarks.',
      },
    ],
    articleSections: [
      {
        heading: 'Fast, Legible Text and Quote Bubbles Without Manual Text-Box Alignment',
        paragraphs: [
          'Trying to center text inside a static bubble PNG in a general image editor is tedious—change one word and you have to resize the shape, re-center the text layer, and nudge the padding all over again.',
          'SpeechMeme binds your typography directly inside each mathematical vector bubble with automatic word wrapping and balanced padding. Whether you need a bright yellow punchline callout, a sleek dark-mode quote bubble, or a tail-free caption sticker for a YouTube thumbnail or slide deck, every typography and border control lives in one clean panel.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What fonts, colors, and stroke options are included in the Text Bubble Generator?',
        answer:
          'You can switch between 5 curated fonts (Meme, Comic, Manga, Clean, Pixel), drag the font size slider from 14 to 52, choose from 5 color themes (White, Dark, Yellow, Chat Blue, Clear), and adjust border stroke thickness.',
      },
      {
        question: 'Does text wrap automatically inside the bubble without overflowing?',
        answer:
          'Yes. As you type inline or resize the bubble\'s corner handles, SpeechMeme automatically wraps and centers your text inside the vector outline so letters stay clean and legible.',
      },
      {
        question: 'Can I make a clean text bubble with no tail for captions or quote callouts?',
        answer:
          'Yes. Select the Caption style (or toggle Bubble Tail off in the control panel) to create crisp rectangular or rounded text callout boxes with no pointer tail.',
      },
      {
        question: 'What is the difference between this graphic Text Bubble Generator and Unicode "bubble text"?',
        answer:
          'Unicode bubble-text tools only convert letters into circled characters. SpeechMeme generates real, high-resolution PNG and GIF speech/text bubble graphics you can layer onto photos, videos, slides, and Discord memes.',
      },
      {
        question: 'Can I put multiple styled text bubbles on the same image?',
        answer:
          'Yes. Click + Add Bubble to place up to 4 independent text or quote bubbles on one canvas, each with its own font, color theme, size, and tail direction.',
      },
    ],
    crossLinks: [
      {
        href: '/text-bubble-png/',
        title: 'Download Blank Text Bubble PNGs',
        description:
          'Clean caption containers, callout boxes, and chat pills at 512px & 1024px.',
      },
      {
        href: '/chat-bubble-generator/',
        title: 'Chat Bubble Generator',
        description:
          'Modern iMessage-style blue, white, and dark pill bubbles for dialogue memes.',
      },
      {
        href: '/transparent-speech-bubble-png/',
        title: 'Transparent PNG Studio',
        description:
          'Build custom auto-cropped alpha text bubble stickers directly on a blank grid.',
      },
      {
        href: '/speech-bubble-generator/',
        title: 'Speech Bubble Generator (All 8 Styles)',
        description:
          'Mix Classic, Thought, Manga, Shout, Whisper, Chat, Pixel, and Caption styles.',
      },
    ],
  },

  'comic-speech-bubble-maker': {
    slug: 'comic-speech-bubble-maker',
    canonicalPath: '/comic-speech-bubble-maker/',
    seoTitle: 'Comic Speech Bubble Maker — Shout, Whisper & Dialogue',
    metaDescription:
      'Create comic book speech bubbles, spiky shout bursts, and dashed whisper balloons online free. Edit multi-character panels and export 2x PNGs — no watermark.',
    badge: 'SHOUT · WHISPER · CLASSIC · MULTI-CHARACTER PANELS',
    h1: 'Comic Speech Bubble Maker',
    subtitle:
      'Pair classic comic dialogue balloons, spiky Shout bursts, dashed Whisper asides, and Thought clouds on any photo or panel—100% editable, free, and watermark-free.',
    appName: 'SpeechMeme Comic Speech Bubble Maker',
    appDescription:
      'Editable comic book speech bubble maker featuring spiky Shout bursts, dashed Whisper asides, Classic ovals, and Thought clouds. Up to 4 live vector bubbles per panel with zero AI credits.',
    dropzoneHint:
      'Spiky Shout burst is pre-selected. Mix with Whisper, Classic & Thought on one panel.',
    steps: [
      {
        title: 'Upload a Comic Panel, Illustration, or Photo',
        description:
          'Drop in your drawing, photo-comic shot, or blank transparent canvas (Ctrl+V paste supported) to start lettering immediately.',
      },
      {
        title: 'Mix Shout, Whisper, Classic & Thought Balloons',
        description:
          'Layer up to 4 independent bubbles on one panel. Pair a spiky Shout burst ("BAM!") with a dashed Whisper aside or classic dialogue oval, switch to the Comic font, and drag every tail 360° so speaker lines never cross.',
      },
      {
        title: 'Export Crisp 2x Comic PNG or GIF',
        description:
          'Download razor-sharp 2x PNGs (with or without a background) for webcomics, zines, YouTube thumbnails, or social strips—zero credits and zero watermarks.',
      },
    ],
    articleSections: [
      {
        heading: 'Full Manual Control Over Comic Pacing—Zero AI Credits or Locked Layers',
        paragraphs: [
          'AI comic lettering tools often misspell words, point tails at the wrong character, and charge credits every time you need to fix a typo. Good comic lettering relies on precise visual pacing: an oval for normal talk, a jagged starburst when a character yells, a dashed outline for a whispered side comment, and a cloud trail for unspoken thoughts.',
          'SpeechMeme gives you instant direct manipulation over up to 4 vector balloons per frame—so you can nudge positions, resize boxes, re-type punchlines, and aim tails with zero regeneration wait and zero cost.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I edit text and move tails after placing a comic bubble without regenerating?',
        answer:
          'Yes. Every bubble stays a live, editable vector layer in your browser—double-click anytime to fix wording, swap styles, adjust stroke thickness, or drag the tail handle 360° with zero AI credit fees.',
      },
      {
        question: 'How do Shout, Whisper, Classic, and Thought bubbles differ in comic storytelling?',
        answer:
          'Classic ovals signal normal speech, jagged Shout bursts convey yelling or sudden shock, dashed Whisper outlines indicate quiet asides, and scalloped Thought clouds reveal inner monologue.',
      },
      {
        question: 'How do I letter a multi-character conversation without tails crossing?',
        answer:
          'Place the first speaker\'s bubble higher and to the left (for left-to-right comic reading), add up to 4 bubbles with + Add Bubble, and drag each blue tail tip directly toward its speaker\'s mouth.',
      },
      {
        question: 'Can I export transparent comic balloons to assemble in Canva, Procreate, or Photoshop?',
        answer:
          'Yes. Toggle Transparent BG under the canvas to export tightly cropped 2x transparent PNG balloons you can layer over multi-panel comic pages in any design software.',
      },
      {
        question: 'Are exported comic bubbles sharp enough for webcomics, YouTube, and self-published strips?',
        answer:
          'Yes. Every balloon is vector-calculated and exported at 2x PNG resolution (up to 2048px) with zero watermarks, making it crisp for webcomics, thumbnails, and social posts.',
      },
    ],
    crossLinks: [
      {
        href: '/manga-speech-bubble-generator/',
        title: 'Manga & Anime Speech Bubble Generator',
        description:
          'High-contrast black-and-white manga ink bubbles for panels and anime edits.',
      },
      {
        href: '/thought-bubble-generator/',
        title: 'Thought Bubble Generator',
        description:
          'Scalloped cloud bubbles with 360° draggable 3-dot trails for inner monologue.',
      },
      {
        href: '/add-speech-bubble-to-image/',
        title: 'Add Speech Bubble to Photo',
        description:
          'Turn real photos and pet pictures into multi-character comic dialogue.',
      },
      {
        href: '/speech-bubble-png/',
        title: '84+ Transparent Speech Bubble PNGs',
        description:
          'Ready-made blank comic balloons for instant 1-click PNG download.',
      },
    ],
  },

  'chat-bubble-generator': {
    slug: 'chat-bubble-generator',
    canonicalPath: '/chat-bubble-generator/',
    seoTitle: 'Chat Bubble Generator — Custom Dialogue & Meme Bubbles',
    metaDescription:
      'Create modern iMessage-style blue, grey, and dark-mode chat bubbles online free. Build dialogue memes or export transparent chat bubble PNGs — no watermark.',
    badge: 'MODERN CHAT PILLS · BLUE & DARK THEMES · 2X PNG & GIF',
    h1: 'Chat Bubble Generator',
    subtitle:
      'Design sleek modern chat bubbles in blue, grey, white, or dark mode—build two-person dialogue memes or export transparent PNG overlays for TikTok, slides, and UI mockups.',
    appName: 'SpeechMeme Chat Bubble Generator',
    appDescription:
      'Modern messaging-style pill chat bubble generator in Chat Blue, White, Dark, Yellow, and Clear themes. Export transparent PNG overlays or Discord GIFs free with zero watermarks.',
    dropzoneHint:
      'Modern Chat pill style is pre-selected. Drop a photo or click Transparent BG below.',
    steps: [
      {
        title: 'Drop a Photo or Start a Transparent Canvas',
        description:
          'Drop in a photo or background (Ctrl+V), or click Transparent BG to build standalone messaging bubble stickers—Chat pill style is pre-selected.',
      },
      {
        title: 'Style Sender & Receiver Bubbles',
        description:
          'Keep the Chat pill style selected, alternate Chat Blue (sent) and White / Dark (received) color themes across up to 4 bubbles, pick the crisp Clean sans-serif font, and flip or aim the rounded corner tails left or right.',
      },
      {
        title: 'Export Transparent PNG or Looping Chat GIF',
        description:
          'Download a crisp 2x transparent PNG for TikTok overlays, YouTube edits, or design mockups, copy straight to clipboard, or export as a Discord-ready GIF.',
      },
    ],
    articleSections: [
      {
        heading: 'Clean Messaging-Style Pill Bubbles for Dialogue Memes, Video Edits, and Overlays',
        paragraphs: [
          'Unlike chunky comic-book ovals, modern messaging apps rely on smooth pill-shaped bubbles with subtle corner tails and high-contrast sent/received color cues.',
          'SpeechMeme\'s Chat Bubble Generator gives you clean, scalable pill bubbles in Chat Blue, White, Dark, Yellow, and Clear themes—built specifically for lightweight back-and-forth dialogue memes, "texts from..." photo overlays, TikTok custom chat stickers, and clean UI callouts without bloated phone-screen templates or watermarks.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How is this Chat Bubble Generator different from a fake iPhone screenshot generator?',
        answer:
          'Fake phone generators create full simulated lock/chat screens with battery icons and timestamps. SpeechMeme creates clean, standalone or photo-overlaid chat bubbles (transparent PNG or GIF) so you can drop modern messaging dialogue onto any photo, video edit, thumbnail, or presentation.',
      },
      {
        question: 'Can I alternate sender and receiver colors like blue vs. grey or dark mode?',
        answer:
          'Yes. Add up to 4 bubbles on one canvas, style one speaker with Chat Blue and the other with White or Dark, and drag or flip each corner tail left and right to show a back-and-forth exchange.',
      },
      {
        question: 'How do I make a transparent chat bubble PNG for TikTok or CapCut overlays?',
        answer:
          'Click Transparent BG under the canvas, type your line inside the Chat pill bubble, and hit Download PNG. SpeechMeme auto-crops the transparent alpha edges so it drops cleanly into CapCut, Premiere, Canva, or TikTok.',
      },
      {
        question: 'How does the Chat style differ from the Classic speech bubble?',
        answer:
          'The Chat style uses smooth, modern rounded pill geometry with a sleek bottom-corner tail (like SMS/iMessage), whereas Classic uses a traditional bold-outlined comic oval with a pointed 360° tail.',
      },
      {
        question: 'Can I export a chat bubble meme as a GIF for Discord?',
        answer:
          'Yes. Click Export Discord GIF to save a single-frame favorite-ready GIF or composite your chat bubbles onto an animated reaction GIF.',
      },
    ],
    crossLinks: [
      {
        href: '/text-bubble-generator/',
        title: 'Text Bubble Generator',
        description:
          'Customize 5 fonts, border stroke thickness, and tail-free caption boxes.',
      },
      {
        href: '/discord-speech-bubble-maker/',
        title: 'Discord Speech Bubble Maker',
        description:
          'Transparent top cutouts ready to star in your Discord GIF Favorites picker.',
      },
      {
        href: '/templates/',
        title: 'Two-Person Dialogue Meme Templates',
        description:
          'Remix ready-made conversation layouts with zero watermarks.',
      },
      {
        href: '/text-bubble-png/',
        title: 'Download Blank Text Bubble PNGs',
        description:
          'Ready-made blue, white, and dark chat pill PNG overlays at 512px & 1024px.',
      },
    ],
  },

  'pixel-speech-bubble-generator': {
    slug: 'pixel-speech-bubble-generator',
    canonicalPath: '/pixel-speech-bubble-generator/',
    seoTitle: 'Pixel Speech Bubble Generator — 8-Bit RPG Text Boxes',
    metaDescription:
      'Make retro 8-bit RPG pixel speech bubbles with crisp stepped borders online free. Add to gaming screenshots, GIFs, or export transparent PNGs — no watermark.',
    badge: '8-BIT STEPPED BORDERS · GAMING & OBS OVERLAYS · PNG & GIF',
    h1: 'Pixel Speech Bubble Generator',
    subtitle:
      'Design crisp 8-bit RPG dialogue boxes with stepped pixel borders and tails—drop onto gaming screenshots, animated clips, or transparent PNG sprite overlays.',
    appName: 'SpeechMeme Pixel Speech Bubble Generator',
    appDescription:
      'Original vector 8-bit and 16-bit RPG pixel speech bubble generator with stepped right-angle borders and tails for gaming screenshots, OBS overlays, Discord emojis, and animated GIFs.',
    dropzoneHint:
      '8-bit stepped Pixel RPG box is pre-selected. Great for game screenshots & OBS.',
    steps: [
      {
        title: 'Load a Game Screenshot, GIF, or Blank Canvas',
        description:
          'Drop in a gaming screenshot or animated clip (Ctrl+V paste supported), or click Transparent BG to build a standalone 8-bit sprite dialogue box.',
      },
      {
        title: 'Type Short Retro Lines & Pick Color Theme',
        description:
          'Double-click the stepped pixel box to type punchy RPG dialogue, switch between classic White, retro Dark (classic JRPG black box with white border), or Yellow themes, and drag the stepped pixel tail toward any character or sprite.',
      },
      {
        title: 'Export Crisp Pixel PNG or Looping Gaming GIF',
        description:
          'Download a razor-sharp transparent PNG for OBS, Twitch, YouTube thumbnails, or Discord emojis—or export an animated gaming GIF under 10MB.',
      },
    ],
    articleSections: [
      {
        heading: 'Authentic Stepped 8-Bit Borders Built for Gamers, Streamers, and Indie Devs',
        paragraphs: [
          'Smooth anti-aliased ovals clash immediately against pixel-art sprites and retro game screenshots. SpeechMeme\'s Pixel style constructs true stepped right-angle borders and a stepped pixel tail as clean vector geometry—giving you that unmistakable classic 8-bit/16-bit RPG dialogue feel inspired by retro console adventures, without drawing a single pixel by hand.',
          'Use it to caption retro gaming clips, mock up indie-game UI dialogue, create custom Discord server stickers, or drop transparent retro callouts straight into OBS and CapCut.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this generator draw real stepped pixel borders instead of smooth curves?',
        answer:
          'Yes. The Pixel style uses crisp, right-angled stepped borders and a matching stepped tail—designed specifically to look sharp over retro gaming screenshots, pixel art, and indie-game UI mockups.',
      },
      {
        question: 'Can I make a dark-mode JRPG dialogue box (black fill with white pixel border)?',
        answer:
          'Yes. Switch the color theme from White to Dark in the right-hand controls to get a classic dark RPG text box with high-contrast white lettering and border.',
      },
      {
        question: 'Can I export a transparent pixel speech bubble for OBS, Twitch, CapCut, or Discord?',
        answer:
          'Yes. Click Transparent BG below the canvas to export a tightly cropped transparent PNG overlay ready for OBS/Streamlabs scenes, YouTube thumbnails, CapCut edits, or Discord server emojis and stickers.',
      },
      {
        question: 'Why do shorter lines look better in 8-bit pixel speech bubbles?',
        answer:
          'Classic retro RPG boxes use bold, wide lettering that reads best in 1–3 concise lines (like "PRESS START!" or "IT\'S DANGEROUS TO GO ALONE"). Keeping text punchy preserves crisp legibility even when scaled down for Discord emojis or stream alerts.',
      },
      {
        question: 'Are these original pixel bubbles safe for streams, YouTube videos, and indie projects?',
        answer:
          'Yes. Every pixel bubble is generated from SpeechMeme\'s own original vector geometry—not ripped copyrighted game UI sprites—so you can use your exports cleanly with zero watermarks.',
      },
    ],
    crossLinks: [
      {
        href: '/speech-bubble-gif-maker/',
        title: 'Speech Bubble GIF Maker',
        description:
          'Add 8-bit dialogue boxes onto animated gaming clips under 10MB.',
      },
      {
        href: '/discord-speech-bubble-maker/',
        title: 'Discord Speech Bubble Maker',
        description:
          'Make transparent reaction cutouts ready for Discord GIF Favorites.',
      },
      {
        href: '/manga-speech-bubble-generator/',
        title: 'Manga Speech Bubble Generator',
        description:
          'High-contrast sharp ink bubbles and spiky shout bursts for anime edits.',
      },
      {
        href: '/transparent-speech-bubble-png/',
        title: 'Transparent PNG Studio',
        description:
          'Export tightly cropped alpha-channel pixel stickers with zero white margins.',
      },
    ],
  },

  'transparent-speech-bubble-png': {
    slug: 'transparent-speech-bubble-png',
    canonicalPath: '/transparent-speech-bubble-png/',
    seoTitle: 'Transparent Speech Bubble PNG Maker — Blank Alpha Lab',
    metaDescription:
      'Create custom transparent speech bubble PNG stickers on a blank alpha canvas. Edit text, drag tails 360°, and export tightly cropped 2x PNGs — no watermark.',
    badge: 'BLANK ALPHA CANVAS · AUTO-CROPPED 2X PNG · NO CHECKERBOARD',
    h1: 'Transparent Speech Bubble PNG Maker',
    subtitle:
      'Customize text, bubble style, and 360° tail direction on a blank alpha canvas—export true transparent, tightly cropped 2x PNG stickers with zero fake checkerboards.',
    appName: 'SpeechMeme Transparent Speech Bubble PNG Maker',
    appDescription:
      'Interactive blank alpha-canvas studio for designing custom transparent speech bubble PNG stickers with editable text, 8 vector styles, 360-degree tails, and smart bounding-box auto-cropping.',
    steps: [
      {
        title: 'Start Directly on a Blank Alpha Canvas',
        description:
          'Skip uploading a background photo. The studio opens on a true transparent canvas so every pixel outside your bubble exports as clean alpha transparency.',
      },
      {
        title: 'Pick a Style, Type Text & Aim the Tail 360°',
        description:
          'Choose any of 8 vector styles, type custom text (or leave it blank), pick a solid fill or Clear theme, and drag the blue tail handle to any exact angle you need.',
      },
      {
        title: 'Export a Tightly Cropped 2x Transparent PNG',
        description:
          'Click Download PNG (or Copy PNG). SpeechMeme automatically trims excess transparent margins around your bubble and tail tip with a clean 16px safety pad—ready to drop straight into CapCut, Canva, Figma, Photoshop, or PowerPoint.',
      },
    ],
    articleSections: [
      {
        heading: 'Custom Alpha-Channel Bubble Stickers—No Fake Checkerboards or Wasted Whitespace',
        paragraphs: [
          'Searching Google Images for a transparent speech bubble almost always ends in frustration: fake gray-and-white checkerboards baked into the image, tails pointing the wrong way, or massive empty borders that make positioning painful in video editors.',
          'SpeechMeme\'s Transparent PNG Studio lets you generate the exact bubble you need on demand—with true RGBA alpha transparency, custom lettering already centered inside, and smart bounding-box auto-cropping so your sticker lands cleanly on any timeline, thumbnail, or slide deck.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is the exported PNG genuinely transparent (no baked-in gray checkerboard)?',
        answer:
          'Yes. The checkerboard shown inside the studio is only a visual guide—your downloaded file has a real transparent alpha channel outside the bubble outline, ready to overlay on any dark or light background.',
      },
      {
        question: 'Does SpeechMeme trim the empty space around my standalone speech bubble?',
        answer:
          'Yes. When exporting from blank Transparent BG mode, SpeechMeme automatically calculates the tight bounding box around your bubble and tail tip (plus a clean 16px safety margin) so you don\'t have to manually crop dead space in Canva or CapCut.',
      },
      {
        question: 'Can I make a translucent or solid-filled transparent bubble sticker?',
        answer:
          'Yes. Pick White, Dark, Yellow, or Chat Blue for a crisp opaque interior that keeps text readable over busy video footage, or pick Clear for a lightweight translucent fill with real alpha outside the border.',
      },
      {
        question: 'When should I use this Transparent PNG Maker vs. the 84+ PNG Library?',
        answer:
          'Use this Studio when you want custom text, fonts, colors, or a specific 360° tail angle baked into your sticker. If you just want to 1-click download ready-made blank shapes at 512px or 1024px, visit our 84+ Transparent PNG Library (/speech-bubble-png/).',
      },
      {
        question: 'Where can I use these transparent speech bubble PNGs?',
        answer:
          'Exported 2x transparent PNGs work seamlessly in CapCut, Premiere Pro, DaVinci Resolve, OBS, Canva, Figma, Photoshop, Procreate, PowerPoint, Google Slides, and Discord stickers.',
      },
    ],
    crossLinks: [
      {
        href: '/speech-bubble-png/',
        title: 'Browse 84+ Ready-Made Speech Bubble PNGs',
        description:
          '1-click downloads of blank alpha speech bubbles at 512px & 1024px.',
      },
      {
        href: '/text-bubble-generator/',
        title: 'Text Bubble Generator',
        description:
          'Style 5 fonts, 5 color themes, and tail-free caption callouts.',
      },
      {
        href: '/thought-bubble-png/',
        title: 'Thought Bubble PNGs',
        description:
          'Blank scalloped cloud PNGs with left, center, and right 3-dot trails.',
      },
      {
        href: '/discord-speech-bubble-maker/',
        title: 'Discord Speech Bubble Maker',
        description:
          'Carve transparent top cutouts directly into reaction photos and GIFs.',
      },
    ],
  },
}
