'use client'
import RollLabel from "./RollLabel";
import { announceLeave } from "./PageLeave";
import { useState, useRef } from 'react'
import NavbarModal from './NavbarModal'
import Link from 'next/link'
import Image from 'next/image'
import OraclePartnerBadge from "./OraclePartnerBadge";
import { useRouter } from 'next/navigation'
import { useIntlayer, useLocale } from "next-intlayer";
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { handleHashLink } from '@/lib/handleHashLink';

type IntlayerKey = Extract<keyof ReturnType<typeof useIntlayer>, string>;

type NavKey =
  | 'Services'
  | 'About Us'
  | 'What Sets Us Apart'
  | 'Make an Impact'
  | 'Career';

interface NavItem {
  labelKey: IntlayerKey
  rightSideButtons: Array<{
    icon: string
    textKey: IntlayerKey
    type: 'primary' | 'secondary' | 'outline'
    link: string
  }>
}

const Navbar = () => {
  const router = useRouter()
  const { locale } = useLocale();
  const content = useIntlayer("navbar");
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeNavKey, setActiveNavKey] = useState<NavKey | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const getLocalizedLink = (path: string) => `/${locale}${path === '/' ? '' : path}`;

  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ─── NAV ITEMS ────────────────────────────────────────────────────────────
  const navItems: Record<NavKey, NavItem> = {
    Services: {
      labelKey: 'services',
      rightSideButtons: [
        {
          icon: '/services/financial.svg',
          textKey: 'financeTransformation',
          type: 'primary' as const,
          link: getLocalizedLink('/finance-transformation')
        },
        {
          icon: '/services/ai.svg',
          textKey: 'aiAutomations',
          type: 'outline' as const,
          link: getLocalizedLink('/ai-automations')
        },
      ]
    },
    'About Us': {
      labelKey: 'aboutUs',
      rightSideButtons: [
        {
          icon: '/services/financial.svg',
          textKey: 'mission',
          type: 'primary' as const,
          link: getLocalizedLink('/business')
        },
        {
          icon: '/blogs.svg',
          textKey: 'team',
          type: 'outline' as const,
          link: getLocalizedLink('/business#team')
        },
        {
          icon: '/tick.svg',
          textKey: 'successStories',
          type: 'outline' as const,
          link: getLocalizedLink('/success-stories')
        },
        {
          icon: '/method.svg',
          textKey: 'features',
          type: 'outline' as const,
          link: getLocalizedLink('/features')
        },
        {
          icon: '/method.svg',
          textKey: 'ourMethodology',
          type: 'outline' as const,
          link: getLocalizedLink('/methodology')
        },
        {
          icon: '/events.svg',
          textKey: 'events',
          type: 'outline' as const,
          link: getLocalizedLink('/events')
        },
        {
          icon: '/blogs.svg',
          textKey: 'media',
          type: 'outline' as const,
          link: getLocalizedLink('/blogs')
        },
        {
          icon: '/tick.svg',
          textKey: 'contactUs',
          type: 'outline' as const,
          link: getLocalizedLink('/contact')
        },
      ]
    },
    'What Sets Us Apart': {
      labelKey: 'whatSetsUsApart',
      rightSideButtons: []
    },
    'Make an Impact': {
      labelKey: 'makeAnImpact',
      rightSideButtons: []
    },
    Career: {
      labelKey: 'career',
      rightSideButtons: []
    },
  }

  const directLinks: Partial<Record<NavKey, string>> = {
    'What Sets Us Apart': getLocalizedLink('/what-sets-us-apart'),
    'Make an Impact': getLocalizedLink('/impacts'),
    Career: getLocalizedLink('/careers'),
  }

  const cancelClose = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }

  const scheduleClose = (duration = 250) => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsModalOpen(false);
      setActiveNavKey(null);
    }, duration);
  }

  const handleNavMouseEnter = (navKey: NavKey) => {
    if (navItems[navKey].rightSideButtons.length === 0) return;
    cancelClose();
    setActiveNavKey(navKey);
    setIsModalOpen(true);
  }

  const handleNavClick = (navKey: NavKey) => {
    const hasDropdown = navItems[navKey].rightSideButtons.length > 0;
    if (!hasDropdown) {
      const link = directLinks[navKey];
      if (link) { announceLeave(link); router.push(link, { scroll: false }); }
      setIsMobileMenuOpen(false);
      return;
    }
    if (isModalOpen && activeNavKey !== navKey) {
      setActiveNavKey(navKey);
    } else if (!isModalOpen) {
      setActiveNavKey(navKey);
      setIsModalOpen(true);
    } else if (activeNavKey === navKey) {
      setIsModalOpen(false);
      setActiveNavKey(null);
    }
    setIsMobileMenuOpen(false);
  }

  const closeModal = () => {
    setIsModalOpen(false);
    setActiveNavKey(null);
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }

  return (
    <>
      <nav className="bg-white shadow-sm w-full z-50 lg:relative">
        <div className="w-full sm:w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex min-w-0 items-center">
              <Link href={getLocalizedLink('/')} className="shrink-0 flex items-center cursor-pointer"><Image src="/new-logo.png" alt="Logo" width={890} height={280} priority sizes="242px" className="h-12 sm:h-14 md:h-[76px] w-auto object-contain py-1" /></Link>
              {/* Phones: Oracle Partner logo sits beside ours (the language switch moves into the menu to make room) */}
              <span className="sm:hidden mx-2 min-[380px]:mx-3 h-6 w-px shrink-0 bg-gray-200" aria-hidden />
              <OraclePartnerBadge tone="light" className="sm:hidden h-5 min-[350px]:h-6 w-auto shrink-0" />
            </div>

            <div className="hidden xl:flex items-center gap-1">
              {/* Oracle Partner logo, right before Services (a little smaller on 1280–1399px screens so the menu fits) */}
              <OraclePartnerBadge tone="light" className="h-8 min-[1400px]:h-10 w-auto" />
              <span className="mx-2 min-[1400px]:mx-3 h-5 w-px bg-gray-200" aria-hidden />
              {(Object.keys(navItems) as NavKey[]).map((key) => (
                <DesktopNavButton
                  key={key}
                  navKey={key}
                  navItems={navItems}
                  activeNavKey={activeNavKey}
                  handleNavMouseEnter={handleNavMouseEnter}
                  scheduleClose={scheduleClose}
                  content={content}
                  router={router}
                  directLinks={directLinks}
                  handleHashLink={handleHashLink}
                />
              ))}

              <span className="mx-2 h-5 w-px bg-gray-200" aria-hidden />
              <LanguageSwitcher />

              <Link
                href={getLocalizedLink("/contact#form")}
                onClick={(e) => handleHashLink(e, getLocalizedLink("/contact#form"), router)}
                className="ml-2 bg-[#C9A84C] hover:bg-[#b8963e] text-[#050E30] px-5 py-2 rounded-full text-sm font-semibold cursor-pointer transition-colors duration-150 whitespace-nowrap flex items-center justify-center"
              >
                <RollLabel>{content.bookConsultation.value}</RollLabel>
              </Link>
            </div>

            <div className="xl:hidden flex items-center gap-3">
              {/* Oracle Partner logo on tablets (phones show it beside the logo) */}
              <OraclePartnerBadge tone="light" className="hidden sm:block h-8 w-auto" />
              <Link
                href={getLocalizedLink("/contact#form")}
                onClick={(e) => handleHashLink(e, getLocalizedLink("/contact#form"), router)}
                className="hidden md:flex items-center justify-center bg-[#C9A84C] hover:bg-[#b8963e] text-[#050E30] px-4 py-2 rounded-full text-sm font-semibold xl:whitespace-nowrap transition-colors duration-150"
              >
                <RollLabel>{content.bookConsultation.value}</RollLabel>
              </Link>

              <div className="hidden sm:block">
                <LanguageSwitcher />
              </div>

              <button
                onClick={toggleMobileMenu}
                className="-m-2.5 cursor-pointer p-2.5 text-gray-500 hover:text-gray-700 focus:outline-none focus:text-gray-700"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="xl:hidden pb-4 border-t border-gray-100 mt-1">
              <div className="flex flex-col divide-y divide-gray-100">
                {(Object.keys(navItems) as NavKey[]).map((key) => (
                  <MobileNavButton
                    key={key}
                    navKey={key}
                    navItems={navItems}
                    activeNavKey={activeNavKey}
                    isModalOpen={isModalOpen}
                    handleNavClick={handleNavClick}
                    content={content}
                  />
                ))}
              </div>

              <div className="sm:hidden flex justify-end px-4 pt-4">
                <LanguageSwitcher />
              </div>

              <div className="px-4 pt-4">
                <Link
                  href={getLocalizedLink("/contact#form")}
                  onClick={(e) => {
                    if (!handleHashLink(e, getLocalizedLink("/contact#form"), router)) {
                      setIsMobileMenuOpen(false);
                    }
                  }}
                  className="w-full flex items-center justify-center bg-[#C9A84C] hover:bg-[#b8963e] text-[#050E30] px-4 py-3 rounded-full text-sm font-semibold transition-colors duration-150"
                >
                  <RollLabel>{content.bookConsultation.value}</RollLabel>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <NavbarModal
        isOpen={isModalOpen}
        onClose={closeModal}
        rightSideButtons={activeNavKey ? navItems[activeNavKey].rightSideButtons : []}
        onMouseEnter={cancelClose}
        onMouseLeave={() => scheduleClose(150)}
        handleHashLink={handleHashLink}
      />
    </>
  )
}

interface DesktopNavButtonProps {
  navKey: NavKey
  navItems: Record<NavKey, NavItem>
  activeNavKey: NavKey | null
  handleNavMouseEnter: (navKey: NavKey) => void
  scheduleClose: (duration?: number) => void
  content: Record<string, any>
  router: ReturnType<typeof useRouter>
  directLinks: Partial<Record<NavKey, string>>
  handleHashLink: (e: React.MouseEvent, link: string, router: ReturnType<typeof useRouter>) => boolean
}

const DesktopNavButton = ({
  navKey,
  navItems,
  activeNavKey,
  handleNavMouseEnter,
  scheduleClose,
  content,
  router,
  directLinks,
  handleHashLink
}: DesktopNavButtonProps) => {
  const hasDropdown = navItems[navKey].rightSideButtons.length > 0;
  const isActive = activeNavKey === navKey;

  if (hasDropdown) {
    return (
      <button
        onMouseEnter={() => handleNavMouseEnter(navKey)}
        onMouseLeave={() => scheduleClose(300)}
        className={`
          text-[#4B5563] cursor-pointer px-2.5 2xl:px-3 py-2 text-sm font-semibold xl:whitespace-nowrap
          transition-colors duration-150 hover:text-gray-900
          ${isActive ? 'border-b-2 border-[#C9A84C] text-gray-900' : ''}
        `}
      >
        <span className="flex items-center gap-1">
          {(content as any)?.[navItems[navKey].labelKey]?.value || (content as any)?.[navItems[navKey].labelKey] || navKey}
          <svg
            className={`w-3.5 h-3.5 mt-0.5 transition-transform duration-200 ${isActive ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={(e) => {
        if (!handleHashLink(e, directLinks[navKey]!, router)) {
          announceLeave(directLinks[navKey]!);
          router.push(directLinks[navKey]!, { scroll: false })
        }
      }}
      className="text-[#4B5563] cursor-pointer px-2.5 2xl:px-3 py-2 text-sm font-semibold xl:whitespace-nowrap transition-colors duration-150 hover:text-gray-900"
    >
      {(content as any)?.[navItems[navKey].labelKey]?.value || (content as any)?.[navItems[navKey].labelKey] || navKey}
    </button>
  );
};

interface MobileNavButtonProps {
  navKey: NavKey
  navItems: Record<NavKey, NavItem>
  activeNavKey: NavKey | null
  isModalOpen: boolean
  handleNavClick: (navKey: NavKey) => void
  content: Record<string, any>
}

const MobileNavButton = ({
  navKey,
  navItems,
  activeNavKey,
  isModalOpen,
  handleNavClick,
  content
}: MobileNavButtonProps) => {
  const hasDropdown = navItems[navKey].rightSideButtons.length > 0;
  const isActive = activeNavKey === navKey && isModalOpen;

  return (
    <button
      onClick={() => handleNavClick(navKey)}
      className={`
        w-full text-left text-[#4B5563] px-4 py-3 text-sm font-semibold
        flex items-center justify-between
        transition-colors duration-150
        ${isActive ? 'bg-yellow-50 border-l-4 border-[#C9A84C] text-gray-900' : 'hover:bg-gray-50'}
      `}
    >
      <span>{(content as any)?.[navItems[navKey].labelKey]?.value || (content as any)?.[navItems[navKey].labelKey] || navKey}</span>
      {hasDropdown && (
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      )}
    </button>
  );
};

export default Navbar
