import Link from "next/link";
import { ASSET_PREFIX } from "@/lib/asset";
import {
  BENCH_ENV,
  CLI_SNAPSHOT_ROWS,
  CLI_VERSION_ROWS,
  FOOTPRINT_ROWS,
  TUI_ROWS,
} from "@/lib/benchmarks";
import { COPY, type Locale } from "@/lib/i18n";

const P = ASSET_PREFIX;

export default function BenchmarksSection({ lang }: { lang: Locale }) {
  const b = COPY[lang].benchmarks;

  return (
    <section id="benchmarks" className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head">
          <p className="kicker">{b.kicker}</p>
          <h2>{b.title}</h2>
          <p>{b.note}</p>
        </div>

        <p className="bench-env">{BENCH_ENV}</p>

        <div className="bench-grid">
          <article className="bench-card">
            <h3>{b.tuiTitle}</h3>
            <p className="bench-sub">{b.tuiNote}</p>
            <div className="bench-table-wrap">
              <table className="bench-table">
                <thead>
                  <tr>
                    <th scope="col">Tool</th>
                    <th scope="col">Version</th>
                    <th scope="col">Stack</th>
                    <th scope="col" className="num">First ms (med / mean / p95)</th>
                    <th scope="col" className="num">CPU % (med / mean)</th>
                    <th scope="col" className="num">RSS MiB (med / mean / p95)</th>
                  </tr>
                </thead>
                <tbody>
                  {TUI_ROWS.map((row) => (
                    <tr key={row.tool} className={row.highlight ? "is-xtop" : undefined}>
                      <td>{row.tool}</td>
                      <td>{row.version}</td>
                      <td>{row.stack}</td>
                      <td className="num">{row.first}</td>
                      <td className="num">{row.cpu}</td>
                      <td className="num">{row.rss}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="bench-card">
            <h3>{b.cliSnapshotTitle}</h3>
            <p className="bench-sub">{b.cliSnapshotNote}</p>
            <div className="bench-table-wrap">
              <table className="bench-table">
                <thead>
                  <tr>
                    <th scope="col">Tool</th>
                    <th scope="col">Workload</th>
                    <th scope="col">Command</th>
                    <th scope="col" className="num">Wall ms</th>
                    <th scope="col" className="num">CPU ms</th>
                    <th scope="col" className="num">RSS MiB</th>
                    <th scope="col" className="num">Output</th>
                  </tr>
                </thead>
                <tbody>
                  {CLI_SNAPSHOT_ROWS.map((row, i) => (
                    <tr key={`${row.tool}-${row.workload}-${i}`} className={row.highlight ? "is-xtop" : undefined}>
                      <td>{row.tool}</td>
                      <td>{row.workload}</td>
                      <td><code>{row.command}</code></td>
                      <td className="num">{row.wall}</td>
                      <td className="num">{row.cpu}</td>
                      <td className="num">{row.rss}</td>
                      <td className="num">{row.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <div className="bench-two">
            <article className="bench-card">
              <h3>{b.cliVersionTitle}</h3>
              <div className="bench-table-wrap">
                <table className="bench-table">
                  <thead>
                    <tr>
                      <th scope="col">Tool</th>
                      <th scope="col">Command</th>
                      <th scope="col" className="num">Wall ms</th>
                      <th scope="col" className="num">CPU ms</th>
                      <th scope="col" className="num">RSS MiB</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CLI_VERSION_ROWS.map((row) => (
                      <tr key={row.tool} className={row.highlight ? "is-xtop" : undefined}>
                        <td>{row.tool}</td>
                        <td><code>{row.command}</code></td>
                        <td className="num">{row.wall}</td>
                        <td className="num">{row.cpu}</td>
                        <td className="num">{row.rss}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="bench-card">
              <h3>{b.takeawaysTitle}</h3>
              <div className="bench-table-wrap">
                <table className="bench-table">
                  <tbody>
                    {b.takeaways.map((row) => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        <td className="wrap">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>

          <article className="bench-card">
            <h3>{b.footprintTitle}</h3>
            <p className="bench-sub">{b.footprintNote}</p>
            <div className="bench-table-wrap">
              <table className="bench-table">
                <thead>
                  <tr>
                    <th scope="col">Tool</th>
                    <th scope="col">Version</th>
                    <th scope="col">Stack</th>
                    <th scope="col">Source</th>
                    <th scope="col" className="num">Package</th>
                    <th scope="col" className="num">Installed</th>
                    <th scope="col" className="num">Executable</th>
                    <th scope="col">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {FOOTPRINT_ROWS.map((row) => (
                    <tr key={row.tool} className={row.highlight ? "is-xtop" : undefined}>
                      <td>{row.tool}</td>
                      <td>{row.version}</td>
                      <td>{row.stack}</td>
                      <td>{row.source}</td>
                      <td className="num">{row.compressed}</td>
                      <td className="num">{row.installed}</td>
                      <td className="num">{row.executable}</td>
                      <td className="wrap">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </div>

        <div className="bench-foot">
          <p>{b.footnote}</p>
          <Link className="bench-link" href={`${P}/docs/en/xtop/docs/benchmarks/`}>
            {b.docsLink} →
          </Link>
        </div>
      </div>
    </section>
  );
}
