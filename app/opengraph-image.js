import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Motta Financial — Tax | Accounting | Advisory';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const logo = await readFile(
    path.join(process.cwd(), 'public/assets/img/logo/logo.png'),
  );
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#EAE6E1',
          borderBottom: '16px solid #6B745D',
        }}
      >
        {/* logo.png is 555x148 */}
        <img src={logoSrc} width={832} height={222} alt="" />
        <div
          style={{
            marginTop: 48,
            fontSize: 34,
            color: '#4A5240',
            letterSpacing: 1,
          }}
        >
          Tech-Forward CPAs. Powered by ALFRED Ai.
        </div>
      </div>
    ),
    size,
  );
}
