import { blog, coverSize } from '@/utils/metadata';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const assets = Promise.all([
  readFile(path.join(process.cwd(), 'public/avatar.png'), 'base64'),
  readFile(path.join(process.cwd(), 'public/fonts/jf-openhuninn-2.1.ttf')),
  readFile(
    path.join(process.cwd(), 'app/og/fonts/NotoSansSC-Regular-subset.ttf')
  ),
]);

// Avoid fetching emoji artwork from a CDN while prerendering.
function coverText(value: string) {
  return value
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\u200d\ufe0f]/gu, '')
    .trim();
}

export async function renderCover(
  title = blog.title,
  description = blog.description
) {
  const [avatar, font, fallback] = await assets;
  const heading = coverText(title) || blog.title;
  const summary = coverText(description);

  const units = heading.replace(/[^a-z0-9 .,-]/g, 'xx').length;
  const fontSize = Math.max(54, Math.min(92, Math.floor(1840 / units)));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          padding: '68px 88px',
          display: 'flex',
          flexDirection: 'column',
          background: '#fafaf9',
          color: '#20272d',
          fontFamily: 'Huninn, Noto',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            flex: 1,
            paddingBottom: 42,
          }}
        >
          <svg
            width="94"
            height="16"
            viewBox="0 0 94 16"
            style={{ marginBottom: 32 }}
          >
            <path
              d="M4 9 Q14 0 25 8 T47 8 T69 8 T90 7"
              fill="none"
              stroke="#3869d4"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              display: 'block',
              fontSize,
              WebkitTextStroke: '0.025em #20272d',
              lineHeight: 1.25,
              wordBreak: 'break-word',
              lineClamp: 2,
            }}
          >
            {heading}
          </div>
          {summary && (
            <div
              style={{
                display: 'block',
                marginTop: 24,
                color: '#616b75',
                fontSize: 34,
                lineHeight: 1.5,
                wordBreak: 'break-word',
                lineClamp: 2,
              }}
            >
              {summary}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/jpeg;base64,${avatar}`}
            width="68"
            height="68"
            alt=""
            style={{ borderRadius: '50%', marginRight: 18 }}
          />
          <span style={{ WebkitTextStroke: '0.6px #20272d' }}>Magren</span>
          <span style={{ marginLeft: 'auto', color: '#69727e', fontSize: 28 }}>
            {new URL(blog.url).hostname}
          </span>
        </div>
      </div>
    ),
    {
      ...coverSize,
      fonts: [
        { name: 'Huninn', data: font },
        { name: 'Noto', data: fallback },
      ],
    }
  );
}
