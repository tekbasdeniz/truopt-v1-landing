import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    async headers() {
        return [{
            source: '/demo.mp4',
            headers: [{ key: 'Cache-Control', value: 'public, max-age=300, s-maxage=86400' }],
        }];
    },
}

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);