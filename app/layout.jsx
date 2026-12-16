import './style.css';
import {name} from '../content.mjs';
import Header from './header';
import Motion from './motion';
export default function Layout({children}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/><Motion/><main id="main">{children}</main><footer><div className="wrap grid"><div><strong>{name}</strong><p>Pressure washing · Window cleaning<br/>Raleigh–Durham, North Carolina</p></div><div><strong>Explore</strong><a href="/residential/">Residential</a><a href="/commercial/">Commercial</a><a href="/gallery/">Gallery</a><a href="/blog/">Cleaning guides</a></div><div><strong>Get in touch</strong><a href="/quote/">Request an estimate</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a></div></div><div className="wrap footnote">© {new Date().getFullYear()} {name} · Website prototype</div></footer></body></html>}
