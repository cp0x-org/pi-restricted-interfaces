import { useEffect, type MouseEvent } from 'react';
import { Link as RouterLink, Outlet, useHref, useLocation, useNavigate } from 'react-router-dom';
import { AppShell } from '@cp0x/pi-ui';
// The top menu of cp0x.com, the same in every cp0x interface: registers <cp0x-site-menu>.
import '@cp0x/site-menu';
import type {} from '@cp0x/site-menu/react';

// material-ui
import { styled, useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Tabs from '@mui/material/Tabs';
import Tab, { TabProps } from '@mui/material/Tab';

// project imports
import { donate, footerLinks, socials } from './Footer';
import LanguageSwitcher from './Header/LanguageSwitcher';
import Loader from 'ui-component/Loader';

import useConfig from 'hooks/useConfig';
import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';
import { SHOW_COUNTRY_PAGE } from 'views/monitor/constants';
import { useI18n } from 'i18n';
import './MainLayout.css';

// ==============================|| MAIN LAYOUT ||============================== //

// Section tabs are real links: crawlable, open in a new tab, and announce aria-current.
const SectionTab = styled((props: TabProps<typeof RouterLink>) => <Tab disableRipple component={RouterLink} {...props} />)({
  fontSize: 'var(--t-nav-size)',
  fontWeight: 600,
  whiteSpace: 'nowrap',
  textTransform: 'none',
  minWidth: 0,
  paddingInline: 'clamp(12px, 3vw, 24px)',
  color: 'var(--muted)',
  '&:hover': { backgroundColor: 'var(--menu-hover)', color: 'var(--ink2)' },
  '&.Mui-selected, &.Mui-selected:hover': {
    color: 'var(--ink)',
    backgroundColor: 'var(--accent-bg)'
  }
});

export default function MainLayout() {
  const theme = useTheme();
  const downMD = useMediaQuery(theme.breakpoints.down('md'));
  const downSM = useMediaQuery(theme.breakpoints.down('sm'));

  const { miniDrawer, i18n, onChangeLocale } = useConfig();
  const { menuMasterLoading } = useGetMenuMaster();

  // Paths must not be substrings of each other: the active tab is matched with pathname.includes().
  const { lang, t, path } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();
  const homeHref = useHref(path('/monitor'));
  const tabs = [
    { label: t.layout.tabs.monitor, path: 'monitor' },
    ...(SHOW_COUNTRY_PAGE ? [{ label: t.layout.tabs.country, path: 'country' }] : []),
    { label: t.layout.tabs.summary, path: 'summary' },
    { label: t.layout.tabs.methodology, path: 'methodology' }
  ];
  const currentTabIndex = tabs.findIndex((tab) => location.pathname.includes(tab.path));

  // Keep <html lang> in sync with the UI language (screen readers, hyphenation, CJK font selection).
  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  // Remember the language of the page being viewed: "/" redirects to it.
  useEffect(() => {
    if (location.pathname !== '/' && i18n !== lang) onChangeLocale(lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, location.pathname]);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    handlerDrawerOpen(!miniDrawer);
  }, [miniDrawer]);

  useEffect(() => {
    downMD && handlerDrawerOpen(false);
  }, [downMD]);

  const socialLinks = socials.map(({ labelKey, ...social }) => ({ ...social, label: t.layout[labelKey] }));
  const localizedFooterLinks = footerLinks.map(({ href, label, labelKey, newTab }) => ({ href, newTab, label: labelKey ? t.layout[labelKey] : (label ?? href) }));

  const handleShellClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    const shellSection = link?.closest('header, footer');
    if (!link || shellSection?.parentElement?.parentElement !== event.currentTarget) return;

    const href = link.getAttribute('href');
    // AppShell renders plain anchors: route Home through React Router.
    if (href === homeHref && !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      navigate(path('/monitor'), { replace: location.pathname === path('/monitor') && location.search === '' && location.hash === '' });
    }
  };

  if (menuMasterLoading) return <Loader />;

  return (
    <div className="restricted-shell" onClick={handleShellClick}>
      <Box component="a" href="#main-content" className="skip-link">
        {t.layout.skip}
      </Box>
      <AppShell
        product={t.layout.product}
        homeHref={homeHref}
        // The short header: cp0x, Permissionless Interfaces and More leave room for the interface's own controls.
        menu={<cp0x-site-menu locale={lang} compact />}
        labels={{
          menu: t.layout.openMenu,
          closeMenu: t.layout.closeMenu,
          nav: t.layout.siteLinks,
          copied: t.layout.copied,
          copyFailed: t.layout.copyFailed,
          copyAddress: (address) => t.layout.copyAddress(address)
        }}
        actions={<LanguageSwitcher />}
        donate={donate}
        socials={socialLinks}
        footerLinks={localizedFooterLinks}
      >
        <Container data-ui="page" maxWidth="xl" sx={{ pt: 2, pb: 4 }}>
          <Tabs
            data-ui="section-tabs"
            value={currentTabIndex === -1 ? false : currentTabIndex}
            role="navigation"
            aria-label={t.layout.sections}
            centered={!downSM}
            variant={downSM ? 'scrollable' : 'standard'}
            scrollButtons={false}
            slotProps={{ indicator: { sx: { display: 'none' } } }}
            sx={{ width: 'fit-content', maxWidth: '100%', mx: 'auto', borderBottom: 'none' }}
          >
            {tabs.map((tab, index) => (
              <SectionTab
                key={tab.path}
                label={tab.label}
                to={path(`/${tab.path}`)}
                aria-current={currentTabIndex === index ? 'page' : undefined}
              />
            ))}
          </Tabs>
          {/* Skip-link target: past both navigation groups (header menu and section tabs). */}
          <Box id="main-content" tabIndex={-1} sx={{ pt: 3, outline: 'none' }}>
            <Outlet />
          </Box>
        </Container>
      </AppShell>
    </div>
  );
}
