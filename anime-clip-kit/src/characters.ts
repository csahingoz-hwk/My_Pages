/**
 * Shared cast. Assets live in public/characters/<id>/:
 *   sheet.jpg       model sheet (turnaround + expressions) - the reference for every new image
 *   cut_closed.png  transparent cutout, mouth closed
 *   cut_open.png    same pose, mouth open (the engine swaps the two for limited-animation lipsync)
 *   closeup.jpg     16:9 close-up, used as the start frame for AI lipsync clips
 * `lock` is the description to paste verbatim into every image prompt so the character stays consistent.
 */
export type Character = {name: string; color: string; height: number; lock: string};

export const STYLE_LOCK =
  '1990s hand-drawn TV anime cel style, hip-hop street-anime aesthetic, bold clean black ink outlines, flat cel shading with hard-edged two-tone shadows, limited muted palette with deep teal-blue shadows and warm amber highlights, slightly gritty, 2D illustration, not photorealistic, not 3D, no text, no captions, no watermark.';

export const characters: Record<string, Character> = {
  mnm: {
    name: 'MnM Delisi',
    color: '#6fd6ff',
    height: 1,
    lock: 'A lean young man in his mid-20s, pale skin, narrow sharp face, intense blue-grey eyes, furrowed dark brows, clean-shaven; black ribbed knit beanie pulled low; oversized charcoal-grey pullover hoodie with white drawstrings; black fingerless gloves; black baggy jeans; white sneakers.',
  },
  dogg: {
    name: 'Nakarat Dogg',
    color: '#ffb84a',
    height: 1.07,
    lock: 'A very tall, lanky Black man in his 40s, long narrow face, thin moustache and goatee, calm half-smile; dark charcoal wide-brim fedora hat; round amber-tinted sunglasses; ankle-length olive-brown trench coat worn open over a dark green turtleneck; dark trousers, black leather shoes; he carries a vintage chrome ribbon microphone.',
  },
  pak: {
    name: 'TurkPak',
    color: '#ff5f78',
    height: 1.02,
    lock: 'An athletic broad-shouldered man in his late 20s, warm olive-tan skin, strong jaw, thin moustache and light chin stubble, dark intense eyes, thick brows; dark burgundy paisley bandana tied around his head with the knot at the front; black leather bomber jacket worn open over a white ribbed tank top; silver chain necklace; dark cargo trousers, black boots.',
  },
};
