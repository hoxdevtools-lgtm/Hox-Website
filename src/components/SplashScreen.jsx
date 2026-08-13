import { useEffect, useState } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js';
import { assetUrl } from '../utils/assets.js';
import { cx } from '../utils/classNames.js';

const MIN_VISIBLE_MS = 900; // keep it on screen at least this long
const FADE_OUT_MS = 700; // matches the CSS opacity transition
const SAFETY_TIMEOUT_MS = 4000; // in case the load event never arrives

export default function SplashScreen() {
    const [hidden, setHidden] = useState(false);
    const [unmounted, setUnmounted] = useState(false);

    useBodyScrollLock(!hidden);

    useEffect(() => {
        const startedAt = Date.now();
        let hideTimer;
        let removeTimer;
        let scheduled = false;

        const hide = () => {
            if (scheduled) return;
            scheduled = true;

            hideTimer = setTimeout(() => {
                setHidden(true);
                removeTimer = setTimeout(() => setUnmounted(true), FADE_OUT_MS);
            }, Math.max(0, MIN_VISIBLE_MS - (Date.now() - startedAt)));
        };

        // React can mount either side of the load event, so handle both cases.
        if (document.readyState === 'complete') hide();
        else window.addEventListener('load', hide);

        const safetyTimer = setTimeout(hide, SAFETY_TIMEOUT_MS);

        return () => {
            window.removeEventListener('load', hide);
            clearTimeout(safetyTimer);
            clearTimeout(hideTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (unmounted) return null;

    return (
        <div className={cx('splash-screen', hidden && 'hidden')} id="splashScreen">
            <div className="splash-mark">
                <img
                    src={assetUrl('assets/images/hox-infotech-logo.png')}
                    alt="Hox Infotech logo"
                    width="360"
                    height="360"
                />
            </div>
            <div className="splash-title">Hox Infotech</div>
            <div className="splash-tagline">Master Tech Skills with Real Projects</div>
            <div className="splash-loader">
                <span />
            </div>
        </div>
    );
}
