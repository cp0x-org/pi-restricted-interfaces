import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import LaunchIcon from '@mui/icons-material/Launch';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SubCard from 'ui-component/cards/SubCard';

import { dataset, interfacesById, loadInterface, versionsOf } from 'data/dataset';
import { interfaceMeta, notFoundMeta } from 'seo/meta';
import { siteUrl, usePageMeta } from 'seo/usePageMeta';
import { tokenLabel } from 'data/countries';
import { InterfaceEntry } from 'types/restrictions';
import { appHref, displayName, evidenceLinks, restrictionsText, tosAgainstGeo } from 'utils/restrictions';
import CountryTokenChips from './components/CountryTokenChips';
import EvidenceList from './components/EvidenceList';
import LevelChip from './components/LevelChip';
import MechanismCard from './components/MechanismCard';
import RepoLink from './components/RepoLink';
import StatusChip from './components/StatusChip';
import ToneChip, { Tone, vpnTone } from './components/ToneChip';
import { TONES } from './tones';
import { localized, useI18n } from 'i18n';

const OBS_TONE: Record<string, Tone> = {
  ok: 'good',
  blocked: 'bad',
  close_only: 'warn',
  feature_limited: 'mild',
  challenge: 'neutral',
  error: 'unknown',
  unknown: 'unknown'
};

export default function InterfacePage() {
  const { id } = useParams<{ id: string }>();
  // The dashboard row is in the bundle; the whole record (notes, evidence, every observation) is its own file, loaded now.
  const row = id ? interfacesById.get(id) : undefined;
  const [detail, setDetail] = useState<InterfaceEntry | null>(null);
  useEffect(() => {
    let alive = true;
    setDetail(null);
    if (row) loadInterface(row.id).then((e) => alive && setDetail(e));
    return () => {
      alive = false;
    };
  }, [row]);
  const { lang, t, L, path } = useI18n();
  const T = t.iface;
  usePageMeta(useMemo(() => (row ? interfaceMeta(detail ?? row, dataset.meta, siteUrl(), lang) : notFoundMeta(lang)), [row, detail, lang]));

  if (!row) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {T.notFound}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {T.notFoundText(id ?? '')}
        </Typography>
        <Button component={RouterLink} to={path('/monitor')} startIcon={<ArrowBackIcon />} variant="text">
          {T.back}
        </Button>
      </Box>
    );
  }

  const versions = versionsOf(row);

  return (
    <Box sx={{ width: '100%' }}>
      <Button component={RouterLink} to={path('/monitor')} startIcon={<ArrowBackIcon />} size="small" sx={{ mb: 2 }}>
        {T.all}
      </Button>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flexWrap: 'wrap', rowGap: 1 }}>
              <Typography variant="h2" component="h1">
                {displayName(row)}
                {row.aka && (
                  <Typography component="span" variant="h4" color="text.secondary" sx={{ fontWeight: 400 }}>
                    {` ${row.aka}`}
                  </Typography>
                )}
              </Typography>
              <LevelChip level={row.level} size="medium" />
              {row.lifecycle === 'legacy' && <ToneChip tone="neutral" size="medium" label={t.chips.legacy} />}
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {lang === 'en' ? row.category : L.CATEGORY_GROUP_LABELS[row.category_group]}
              {detail ? ` · ${detail.chains}` : ''}
            </Typography>
            {detail?.description && (
              <Typography variant="body1" sx={{ mt: 1.5, maxWidth: '80ch' }}>
                {localized(lang, detail.description, detail.description_zh)}
              </Typography>
            )}
            {row.networks.length > 0 && (
              <Stack direction="row" spacing={0.5} sx={{ mt: 1, flexWrap: 'wrap', rowGap: 0.5 }}>
                {row.networks.map((n) => (
                  <ToneChip key={n} tone="neutral" label={n} />
                ))}
              </Stack>
            )}
            {row.lifecycle === 'legacy' && (
              <Alert severity="warning" sx={{ mt: 1.5, maxWidth: '80ch' }}>
                <AlertTitle>{T.legacyTitle}</AlertTitle>
                {row.lifecycle_note}
              </Alert>
            )}
            {versions.length > 0 && (
              <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mt: 1.5, flexWrap: 'wrap', rowGap: 0.75 }}>
                <Typography variant="body2" color="text.secondary">
                  {T.otherVersions}
                  {t.seo.colon}
                </Typography>
                {versions.map((v) => (
                  <Chip
                    key={v.id}
                    component={RouterLink}
                    to={path(`/monitor/${v.id}`)}
                    clickable
                    size="small"
                    sx={{
                      color: TONES.neutral.fg,
                      backgroundColor: TONES.neutral.bg,
                      fontSize: 12,
                      fontWeight: 600,
                      textTransform: 'none',
                      borderRadius: 'var(--r-tag)'
                    }}
                    label={v.lifecycle === 'legacy' ? `${displayName(v)} · ${t.chips.legacy}` : displayName(v)}
                  />
                ))}
              </Stack>
            )}
            <Typography variant="body2" sx={{ mt: 1.5, maxWidth: '80ch' }}>
              {restrictionsText(row, t.monitor.restrictionsTip, L.MECHANISM_LABELS, t.seo.listSep, L.LEVEL_DESCRIPTIONS['n/a'])}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap', rowGap: 1 }}>
              <Button
                href={appHref(row)}
                target="_blank"
                rel="noopener noreferrer"
                variant="text"
                size="small"
                color="inherit"
                endIcon={<LaunchIcon />}
                sx={{ textTransform: 'none', backgroundColor: 'var(--surface2)', color: 'var(--ink2)' }}
              >
                {row.url.replace(/^https?:\/\//, '')}
              </Button>
              {row.frontend_repo && (
                <Button
                  href={row.frontend_repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="text"
                  size="small"
                  color="inherit"
                  startIcon={<GitHubIcon />}
                  sx={{ backgroundColor: 'var(--surface2)', color: 'var(--ink2)' }}
                >
                  {T.frontendCode}
                </Button>
              )}
              {row.alternatives.map((a) => (
                <Button
                  key={a.url}
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="text"
                  size="small"
                  endIcon={<LaunchIcon />}
                  sx={{
                    textTransform: 'none',
                    borderRadius: 'var(--r-pill)',
                    backgroundColor: 'var(--accent-bg)',
                    color: 'var(--accent)',
                    '&:hover, &:focus-visible': { backgroundColor: 'var(--accent-bg)', boxShadow: 'inset 0 0 0 1px var(--accent-border)' }
                  }}
                >
                  {T.altPrefix} {a.name}
                </Button>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Stack spacing={0.5}>
                  <Box>
                    <RepoLink entry={detail ?? row} large />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {T.frontendCode}
                    {detail?.repo_last_commit ? T.lastCommit(detail.repo_last_commit) : ''}
                  </Typography>
                </Stack>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Stack spacing={0.5}>
                  <Typography variant="h5" component="p">
                    {detail ? L.CONFIDENCE_LABELS[detail.confidence] : '…'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {T.confidence}
                  </Typography>
                </Stack>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Stack spacing={0.5}>
                  <Typography variant="h5" component="p">
                    {dataset.meta.generated}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {T.checked}
                  </Typography>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>

      {detail ? (
        <InterfaceDetails entry={detail} />
      ) : (
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ py: 4 }}>
          <CircularProgress size={20} />
          <Typography variant="body2" color="text.secondary">
            {T.loading}
          </Typography>
        </Stack>
      )}
    </Box>
  );
}

/** Everything below the header: mechanisms, Terms, notes, live checks, every observation and the evidence. */
function InterfaceDetails({ entry }: { entry: InterfaceEntry }) {
  const { t, L } = useI18n();
  const T = t.iface;
  const links = evidenceLinks(entry);
  const liveChecks = entry.live;

  // Compare the Terms list with the Geo Block lists above so the page does not repeat a country list.
  const tosVsGeo = tosAgainstGeo(entry);

  return (
    <>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <MechanismCard
            title={L.MECHANISM_LABELS.geo_site}
            chip={<StatusChip status={entry.geo_site.s} />}
            rows={[{ label: T.howEnforced, value: entry.geo_site.method }]}
            countries={[
              { label: T.blockedCountries, tokens: entry.geo_site.countries },
              { label: T.closeOnlyCountries, tokens: entry.geo_site.close_only }
            ]}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <MechanismCard
            title={L.MECHANISM_LABELS.geo_feature}
            chip={<StatusChip status={entry.geo_feature.s} />}
            rows={[
              { label: T.scope, value: entry.geo_feature.scope },
              { label: T.assetFilter, value: entry.asset_filter }
            ]}
            countries={[{ label: T.affected, tokens: entry.geo_feature.countries }]}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <MechanismCard
            title={L.MECHANISM_LABELS.screening}
            chip={<StatusChip status={entry.screening.s} />}
            rows={[
              { label: T.provider, value: entry.screening.provider },
              {
                label: T.whereRuns,
                value: entry.screening.layer
                  ? `${L.LAYER_LABELS[entry.screening.layer]} — ${L.LAYER_DESCRIPTIONS[entry.screening.layer]}`
                  : ''
              },
              {
                label: T.failMode,
                value: entry.screening.fail
                  ? `${L.FAIL_LABELS[entry.screening.fail]}${entry.screening.fail_note ? ` (${entry.screening.fail_note})` : ''}`
                  : ''
              }
            ]}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <MechanismCard
            title={L.MECHANISM_LABELS.vpn}
            chip={<ToneChip tone={vpnTone(entry.vpn.s)} label={L.VPN_LABELS[entry.vpn.s]} />}
            rows={[{ label: T.note, value: entry.vpn.note }]}
          />
        </Grid>
        {entry.kyc && (
          <Grid size={{ xs: 12, md: 6 }}>
            <MechanismCard
              title={L.MECHANISM_LABELS.kyc}
              chip={<StatusChip status={entry.kyc.s} />}
              rows={[
                { label: T.kycScope, value: entry.kyc.scope },
                {
                  label: T.whereRuns,
                  value: entry.kyc.layer ? `${L.LAYER_LABELS[entry.kyc.layer]} — ${L.LAYER_DESCRIPTIONS[entry.kyc.layer]}` : ''
                }
              ]}
            />
          </Grid>
        )}
        <Grid size={{ xs: 12 }}>
          <MechanismCard
            title={T.tos}
            chip={
              <ToneChip
                tone={entry.tos.us === 'yes' ? 'bad' : entry.tos.us === 'partial' ? 'mild' : 'neutral'}
                label={`${T.usPersons}: ${L.TOS_US_LABELS[entry.tos.us]}${entry.tos.us_scope ? ` (${entry.tos.us_scope})` : ''}`}
              />
            }
            rows={[
              {
                label: T.document,
                value: entry.tos.url ? (
                  <Link href={entry.tos.url} target="_blank" rel="noopener noreferrer" underline="hover">
                    {entry.tos.url.replace(/^https?:\/\//, '')}
                  </Link>
                ) : (
                  T.notFoundDoc
                )
              },
              { label: T.lastUpdated, value: entry.tos.updated },
              { label: T.restrictedAsWritten, value: entry.tos.restricted },
              ...(tosVsGeo.compared && tosVsGeo.onlyInTerms.length === 0
                ? [{ label: T.named, value: T.allInGeoBlock(entry.tos.restricted_codes.length) }]
                : [])
            ]}
            countries={[
              { label: tosVsGeo.compared ? T.namedOnlyInTerms : T.named, tokens: tosVsGeo.onlyInTerms },
              { label: T.blockedNotNamed, tokens: tosVsGeo.blockedNotNamed }
            ]}
          />
        </Grid>
      </Grid>

      {T.dataNote && (
        <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: -1.5, mb: 2 }}>
          {T.dataNote}
        </Typography>
      )}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SubCard title={T.notes} titleComponent="h2" sx={{ height: '100%' }}>
            <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
              {entry.notes || T.noNotes}
            </Typography>
            {entry.repo_status && (
              <Typography variant="caption" color="text.secondary" component="div" sx={{ mt: 1.5 }}>
                {T.repoStatus}: {entry.repo_status}
              </Typography>
            )}
          </SubCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SubCard title={T.liveChecks} titleComponent="h2" sx={{ height: '100%' }}>
            {liveChecks.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                {T.noLive}
              </Typography>
            ) : (
              <List dense disablePadding>
                {liveChecks.map((l, n) => (
                  <ListItem key={n} disableGutters sx={{ py: 0.25 }}>
                    <Typography variant="body2">{l}</Typography>
                  </ListItem>
                ))}
              </List>
            )}
            <Typography variant="caption" color="text.secondary" component="div" sx={{ mt: 1.5 }}>
              {T.egress}: {dataset.meta.live_check_egress}
            </Typography>
            {entry.geo_endpoints.length > 0 && (
              <Typography variant="caption" color="text.secondary" component="div" sx={{ mt: 1 }}>
                {T.probeEndpoints}: {entry.geo_endpoints.join(', ')}
              </Typography>
            )}
            {entry.api_probes.length > 0 && (
              <Typography variant="caption" color="text.secondary" component="div" sx={{ mt: 1 }}>
                {T.apiProbes}: {entry.api_probes.map((p) => `${p.method} ${p.url} (${p.name})`).join(', ')}
              </Typography>
            )}
          </SubCard>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <SubCard title={T.observations} titleComponent="h2">
            {entry.observations.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                {T.notProbed}
              </Typography>
            ) : (
              <TableContainer>
                <Table size="small" aria-label="live observations">
                  <TableHead>
                    <TableRow>
                      <TableCell>{T.obsCols.country}</TableCell>
                      <TableCell>{T.obsCols.vantage}</TableCell>
                      <TableCell>{T.obsCols.target}</TableCell>
                      <TableCell>{T.obsCols.result}</TableCell>
                      <TableCell>{T.obsCols.http}</TableCell>
                      <TableCell>{T.obsCols.when}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {entry.observations.map((o) => (
                      <TableRow key={`${o.country}-${o.region ?? ''}-${o.proxy_type}-${o.kind}-${o.url}`} sx={{ '&:not(.MuiTableRow-head, .MuiTableRow-footer):hover': { backgroundColor: 'transparent' } }}>
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {tokenLabel(o.region ?? o.country, t.intlLocale, L.REGION_LABELS)}
                        </TableCell>
                        <TableCell>{L.PROXY_TYPE_LABELS[o.proxy_type]}</TableCell>
                        <TableCell sx={{ wordBreak: 'break-all' }}>
                          <Typography variant="caption" color="text.secondary" component="div">
                            {o.kind === 'site' ? T.landing : o.kind === 'api' ? T.apiProbe : T.geoEndpoint}
                          </Typography>
                          {o.url}
                        </TableCell>
                        <TableCell>
                          <ToneChip tone={OBS_TONE[o.ui_state]} label={L.OBS_STATE_LABELS[o.ui_state]} tooltip={o.note || undefined} />
                          {Object.keys(o.flags).length > 0 && (
                            <Typography variant="caption" color="text.secondary" component="div">
                              {Object.entries(o.flags)
                                .map(([k, v]) => `${k}=${String(v)}`)
                                .join(' ')}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          {o.http_status ?? '—'}
                          {o.final_url && o.final_url !== o.url && (
                            <Typography variant="caption" color="text.secondary" component="div" sx={{ wordBreak: 'break-all' }}>
                              → {o.final_url}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{o.at.slice(0, 10)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </SubCard>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <SubCard title={T.evidence} titleComponent="h2">
            <EvidenceList links={links} />
            {entry.frontend_repo && (
              <Typography variant="caption" color="text.secondary" component="div" sx={{ mt: 1.5 }}>
                {T.pathsNote(dataset.meta.generated)}
              </Typography>
            )}
          </SubCard>
        </Grid>
        {entry.tos.restricted_codes.length > 0 && entry.geo_site.countries.length === 0 && (
          <Grid size={{ xs: 12 }}>
            <Typography variant="caption" color="text.secondary">
              {T.tosCountries} <CountryTokenChips tokens={entry.tos.restricted_codes} max={40} />
            </Typography>
          </Grid>
        )}
      </Grid>
    </>
  );
}
