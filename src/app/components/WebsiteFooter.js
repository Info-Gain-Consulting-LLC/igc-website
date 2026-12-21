import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import WhiteLogo from "./igclogowhite.svg";
import "./website-footer.css";

// Destinations and office details retained from the site's existing contact/footer content.
const socialLinks = [
  ["LinkedIn", "https://www.linkedin.com/company/info-gain-consulting"],
  ["YouTube", "https://www.youtube.com/@InfoGainConsulting"],
  ["X", "https://x.com/IGCKE"],
  ["Facebook", "https://www.facebook.com/share/1E69kwdCj2/", true],
  ["Instagram", "https://www.instagram.com/infogainconsulting?cnvx=MXdzNXl2aDFjbnJqNg==", true],
];

const socialIconPaths = {
  LinkedIn: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0Z",
  YouTube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.016 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.121 2.136c1.872.505 9.377.505 9.377.505s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z",
  X: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.472l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403Z",
  Facebook: "M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.095 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.931-1.956 1.887v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.095 24 18.1 24 12.073Z",
};

function SocialIcon({ name }) {
  return <svg className="igc-footer-social-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">{name === "Instagram" ? <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.5" cy="6.5" r="1.1" /></> : <path d={socialIconPaths[name]} />}</svg>;
}

export default function WebsiteFooter() {
  return <footer className="home-footer igc-site-footer">
    <div className="igc-footer-inner">
      <div className="igc-footer-main">
        <div className="igc-footer-brand"><Link href="/" aria-label="Info Gain Consulting home"><Image src={WhiteLogo} alt="Info Gain Consulting" width={190} height={70} /></Link><p>Good people.<br />Thoughtful technology.</p><a className="igc-footer-email" href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</a></div>
        <nav className="igc-footer-explore" aria-label="Explore IGC"><h2>Explore IGC</h2><Link href="/solutions">Our solutions</Link><Link href="/casestudies">Our work</Link><Link href="/aboutus">About IGC</Link><Link href="/careers">Careers</Link><Link href="/insights">Insights</Link><Link href="/#contact">Contact us</Link></nav>
        <div className="igc-footer-office"><h2>Nairobi, Kenya</h2><address><a href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA" aria-label="View Nairobi office on Google Maps">Parkside Villas<br />Muthaiga North Road<br />Nairobi, Kenya</a><a href="tel:+254727140583">+254 727 140 583</a></address></div>
        <div className="igc-footer-office"><h2>Washington, DC area, USA</h2><address><a href="https://www.google.com/maps/place/1751+Pinnacle+Dr+6th+floor,+Tysons,+VA+22102,+USA/@38.9210906,-77.2285495,17z/data=!3m1!4b1!4m6!3m5!1s0x89b64aee2393f941:0x4d7545b2bed6785a!8m2!3d38.9210906!4d-77.2285495!16s%2Fg%2F11mbng9xds" aria-label="View US office on Google Maps">1751 Pinnacle Dr, 6th Floor<br />McLean, VA 22102-4903<br />USA</a><a href="tel:+17037550821">+1 703 755 0821</a><a className="igc-footer-us-site" href="https://infogainconsulting.com/" target="_blank" rel="noopener noreferrer" aria-label="US website (opens in a new tab)">US website<span aria-hidden="true">&#8599;</span></a></address></div>
      </div>
      <div className="igc-footer-utility"><nav aria-label="IGC social media">{socialLinks.map(([label,href,newTab]) => <a className="igc-footer-social" href={href} key={label} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined} aria-label={`Info Gain Consulting on ${label}${newTab ? " (opens in a new tab)" : ""}`}><SocialIcon name={label} /><span>{label}</span></a>)}</nav><a className="igc-footer-top" href="#site-top">Back to top<ArrowUp size={17} aria-hidden="true" /></a></div>
      <div className="igc-footer-legal"><p>© {new Date().getFullYear()} Info Gain Consulting</p><nav aria-label="Legal information"><Link href="/privacypolicy">Privacy policy</Link><Link href="/terms-and-conditions">Terms and conditions</Link></nav></div>
    </div>
  </footer>;
}
