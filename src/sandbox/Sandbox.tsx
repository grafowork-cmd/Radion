import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import * as Lucide from 'lucide-react'

import { Accordion } from '../components/Accordion/Accordion'
import { Badge } from '../components/Badge/Badge'
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb'
import { Button } from '../components/Button/Button'
import { ButtonGroup, ButtonGroupItem } from '../components/ButtonGroup/ButtonGroup'
import { CheckboxGroup } from '../components/Checkbox/Checkbox'
import { DatePicker } from '../components/DatePicker/DatePicker'
import { Dropdown } from '../components/Dropdown/Dropdown'
import { FileUploadPrompt } from '../components/FileUpload/FileUpload'
import { IconButton } from '../components/IconButton/IconButton'
import { Input } from '../components/Input/Input'
import { ModalCard } from '../components/Modal/Modal'
import { Pagination } from '../components/Pagination/Pagination'
import { ProgressBar } from '../components/ProgressBar/ProgressBar'
import { ProgressStepper } from '../components/ProgressStepper/ProgressStepper'
import { SideNavigation } from '../components/SideNavigation/SideNavigation'
import { Slider } from '../components/Slider/Slider'
import { Tag } from '../components/Tag/Tag'
import { TextArea } from '../components/TextArea/TextArea'
import { Toast } from '../components/Toast/Toast'
import { Tooltip } from '../components/Tooltip/Tooltip'

type Canvas = 'light' | 'white' | 'grey' | 'dark'

function Spec({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="sb-spec">
      {label && <p className="sb-label">{label}</p>}
      {children}
    </div>
  )
}
const Row = ({ children }: { children: ReactNode }) => <div className="sb-row">{children}</div>
const Section = ({ id, title, lede, children }: { id: string; title: string; lede: string; children: ReactNode }) => (
  <section className="sb-sec" id={id}>
    <h2>{title}</h2>
    <p className="sb-lede">{lede}</p>
    {children}
  </section>
)

const FRUIT = [
  { value: 'apple', label: 'Apple' }, { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' }, { value: 'durian', label: 'Durian', disabled: true },
]
const STEPS = [
  { label: 'Account', description: 'Create your account', state: 'completed' as const, indicator: 'icon' as const },
  { label: 'Profile', description: 'Set up your profile', state: 'active' as const, indicator: 'number' as const, number: '2' },
  { label: 'Review', description: 'Review your details', state: 'inactive' as const, indicator: 'number' as const, number: '3' },
  { label: 'Done', description: 'All set!', state: 'inactive' as const, indicator: 'dot' as const },
]
const CRUMBS = [{ label: 'Home', href: '#' }, { label: 'Components', href: '#' }, { label: 'Breadcrumb' }]
const ICONS = ['Home','Search','Settings','User','Bell','Mail','Heart','Star','Calendar','Camera','Download','Upload','Share2','Trash2','Pencil','Plus','Check','X','ArrowRight','Filter','Lock','Globe','Image','Layers'] as const

const SECTIONS = [
  ['Actions', ['Button', 'Icon Button', 'Button Group']],
  ['Forms', ['Input', 'Text Area', 'Dropdown', 'Checkbox', 'Slider', 'Date Picker', 'File Upload']],
  ['Feedback', ['Badge', 'Tag', 'Toast', 'Tooltip', 'Progress Bar', 'Progress Stepper']],
  ['Navigation', ['Breadcrumb', 'Pagination', 'Side Navigation']],
  ['Surfaces', ['Accordion', 'Modal']],
  ['Foundations', ['Icons']],
] as const
const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '-')

export default function Sandbox() {
  const [canvas, setCanvas] = useState<Canvas>('light')
  const [active, setActive] = useState('button')
  const [text, setText] = useState('')
  const [area, setArea] = useState('')
  const [fruit, setFruit] = useState('')
  const [checked, setChecked] = useState(false)
  const [vol, setVol] = useState(40)
  const [date, setDate] = useState<Date | null>(null)
  const [nav, setNav] = useState('home')

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' },
    )
    document.querySelectorAll('.sb-sec').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="sb" data-canvas={canvas}>
      <aside className="sb-rail">
        <div className="sb-brand">Radion</div>
        <div className="sb-sub">Sandbox · {SECTIONS.reduce((n, [, l]) => n + l.length, 0)} components</div>
        {SECTIONS.map(([group, items]) => (
          <div key={group}>
            <h6>{group}</h6>
            {items.map((i) => (
              <a key={i} href={`#${slug(i)}`} className={active === slug(i) ? 'on' : ''}>{i}</a>
            ))}
          </div>
        ))}
      </aside>

      <main className="sb-main">
        <div className="sb-bar">
          <div className="grow">Every component, every variant, on one page.</div>
          <span className="sb-seg-label">Canvas</span>
          <div className="sb-seg">
            {(['light', 'white', 'grey', 'dark'] as Canvas[]).map((c) => (
              <button key={c} className={canvas === c ? 'on' : ''} onClick={() => setCanvas(c)}>{c}</button>
            ))}
          </div>
        </div>

        <Section id="button" title="Button" lede="Primary, secondary, outlined and text actions in three sizes, plus the destructive modifier.">
          {(['primary', 'secondary', 'outlined', 'text'] as const).map((v) => (
            <Spec key={v} label={v}>
              <Row>
                <Button variant={v} size="large">Large</Button>
                <Button variant={v} size="medium">Medium</Button>
                <Button variant={v} size="small">Small</Button>
                <Button variant={v} size="medium" iconLeft>Icon left</Button>
                <Button variant={v} size="medium" iconRight>Icon right</Button>
                <Button variant={v} size="medium" disabled>Disabled</Button>
              </Row>
            </Spec>
          ))}
          <Spec label="destructive">
            <Row>
              <Button variant="primary" destructive>Delete</Button>
              <Button variant="secondary" destructive>Remove</Button>
              <Button variant="outlined" destructive>Discard</Button>
              <Button variant="text-secondary">Text secondary</Button>
            </Row>
          </Spec>
        </Section>

        <Section id="icon-button" title="Icon Button" lede="Square and round icon-only buttons.">
          {(['primary', 'secondary', 'default', 'symbol'] as const).map((v) => (
            <Spec key={v} label={v}>
              <Row>
                <IconButton variant={v} size="large" aria-label="large" />
                <IconButton variant={v} size="medium" aria-label="medium" />
                <IconButton variant={v} size="small" aria-label="small" />
                <IconButton variant={v} size="medium" shape="round" aria-label="round" />
              </Row>
            </Spec>
          ))}
        </Section>

        <Section id="button-group" title="Button Group" lede="Segmented controls for switching views.">
          <Spec>
            <div className="sb-col">
              {(['small', 'medium', 'large'] as const).map((s) => (
                <ButtonGroup key={s} size={s}>
                  <ButtonGroupItem>Day</ButtonGroupItem><ButtonGroupItem>Week</ButtonGroupItem>
                  <ButtonGroupItem>Month</ButtonGroupItem><ButtonGroupItem>Year</ButtonGroupItem>
                </ButtonGroup>
              ))}
            </div>
          </Spec>
        </Section>

        <Section id="input" title="Input" lede="Single-line text field across sizes and validation states.">
          <Spec>
            <div className="sb-grid">
              <Input size="small" showLabel={false} placeholder="Small" value={text} onChange={setText} />
              <Input size="medium" label="Email" showLabel placeholder="you@example.com" value={text} onChange={setText} showFieldnote fieldnote="We'll never share your email." />
              <Input size="large" label="Full name" showLabel placeholder="Jane Smith" value={text} onChange={setText} />
              <Input size="medium" label="Email" showLabel placeholder="you@example.com" value="" onChange={() => {}} state="error" errorText="Enter a valid email." />
              <Input size="medium" label="Username" showLabel placeholder="johndoe" value="" onChange={() => {}} state="warning" warningText="May already be taken." />
            </div>
          </Spec>
        </Section>

        <Section id="text-area" title="Text Area" lede="Multi-line input with character count and error states.">
          <Spec>
            <div className="sb-grid">
              <TextArea size="medium" label="Message" showLabel placeholder="Write here…" value={area} onChange={setArea} rows={4} />
              <TextArea size="large" label="Bio" showLabel placeholder="Tell us about yourself…" value={area} onChange={setArea} showCount maxLength={200} rows={4} />
              <TextArea size="medium" label="Feedback" showLabel placeholder="What went wrong?" value="" onChange={() => {}} state="error" errorText="Cannot be empty." rows={4} />
            </div>
          </Spec>
        </Section>

        <Section id="dropdown" title="Dropdown" lede="Single-select menu.">
          <Spec>
            <div className="sb-grid">
              <Dropdown options={FRUIT} value={fruit} onChange={setFruit} placeholder="Select a fruit" showLabel={false} />
              <Dropdown options={FRUIT} value={fruit} onChange={setFruit} placeholder="Select a fruit" label="Favourite fruit" showLabel showFieldnote fieldnote="Shown on your profile." />
              <Dropdown options={FRUIT} value="" placeholder="Select" label="Favourite fruit" showLabel state="error" errorText="Please select one." />
              <Dropdown options={FRUIT} value="" placeholder="Unavailable" label="Favourite fruit" showLabel state="disabled" />
            </div>
          </Spec>
        </Section>

        <Section id="checkbox" title="Checkbox" lede="With field notes and warning / error states.">
          <Spec>
            <div className="sb-grid">
              <CheckboxGroup label="Accept terms" checked={checked} onChange={setChecked} />
              <CheckboxGroup label="Subscribe" checked={checked} onChange={setChecked} showFieldnote fieldnote="Unsubscribe any time." />
              <CheckboxGroup label="Experimental" checked={checked} onChange={setChecked} state="warning" warningText="May be unstable." />
              <CheckboxGroup label="Privacy policy" checked={false} onChange={setChecked} state="error" errorText="Required." />
            </div>
          </Spec>
        </Section>

        <Section id="slider" title="Slider" lede="Website and mobile handles, with value labels.">
          <Spec>
            <div className="sb-grid">
              <Slider type="website" label="Volume" min={0} max={100} value={vol} onChange={setVol} />
              <Slider type="mobile" label="Brightness" min={0} max={100} value={vol} onChange={setVol} />
              <Slider type="website" label="Price" min={0} max={500} value={vol} onChange={setVol} leftLabel="$0" rightLabel="$500" showMinMax formatValue={(v) => `$${v}`} />
              <Slider type="website" label="Disabled" min={0} max={100} value={30} disabled />
            </div>
          </Spec>
        </Section>

        <Section id="date-picker" title="Date Picker" lede="Single date, range, with input and actions.">
          <Spec>
            <Row>
              <DatePicker mode="single" value={date} onChange={setDate} />
              <DatePicker mode="range" />
              <DatePicker mode="single" value={date} onChange={setDate} showInput showActions />
            </Row>
          </Spec>
        </Section>

        <Section id="file-upload" title="File Upload" lede="Three prompt styles.">
          <Spec>
            <div className="sb-grid">
              {(['drop-drag', 'browse-files', 'drag-or-browse'] as const).map((t) => (
                <FileUploadPrompt key={t} type={t} hint="PNG, JPG or PDF up to 10MB" />
              ))}
            </div>
          </Spec>
        </Section>

        <Section id="badge" title="Badge" lede="Status labels in filled, outlined and pill shapes.">
          {(['default', 'success', 'warning', 'error', 'information'] as const).map((t) => (
            <Spec key={t} label={t}>
              <Row>
                <Badge label={t} type={t} size="large" showLeftIcon />
                <Badge label={t} type={t} badgeStyle="outlined" size="large" showLeftIcon />
                <Badge label={t} type={t} shape="pill" size="large" showCount count={12} />
              </Row>
            </Spec>
          ))}
        </Section>

        <Section id="tag" title="Tag" lede="Removable, counted and status-dot tags.">
          <Spec>
            <div className="sb-col">
              <Row><Tag size="sm" label="Design" /><Tag size="md" label="Engineering" /><Tag size="lg" label="Product" /></Row>
              <Row><Tag size="sm" action="x-close" label="React" /><Tag size="md" action="x-close" label="TypeScript" /><Tag size="lg" action="x-close" label="CSS" /></Row>
              <Row><Tag size="sm" action="count" label="Issues" count={3} /><Tag size="md" action="count" label="PRs" count={12} /><Tag size="lg" action="count" label="All" count={99} /></Row>
              <Row><Tag size="md" icon="dot" label="Active" dotColor="#22c55e" /><Tag size="md" icon="dot" label="Pending" dotColor="#f59e0b" /><Tag size="md" icon="dot" label="Offline" dotColor="#ef4444" /></Row>
            </div>
          </Spec>
        </Section>

        <Section id="toast" title="Toast" lede="Notifications with optional actions.">
          <Spec>
            <div className="sb-grid">
              {(['default', 'success', 'warning', 'error'] as const).map((s) => (
                <Toast key={s} state={s} title={`${s[0].toUpperCase()}${s.slice(1)} notification`} description="Optional supporting message." dismissable />
              ))}
              <Toast state="default" title="Update available" description="A new version is ready." showActions primaryLabel="Update now" secondaryLabel="Later" />
            </div>
          </Spec>
        </Section>

        <Section id="tooltip" title="Tooltip" lede="Default, dual-text and comprehensive.">
          <Spec>
            <Row>
              <Tooltip type="default" direction="top-middle" label="Top" />
              <Tooltip type="default" direction="bottom-middle" label="Bottom" />
              <Tooltip type="default" direction="right" label="Right" />
              <Tooltip type="dual-text" direction="top-middle" label="Width" labelRight="320px" />
              <Tooltip type="comprehensive" direction="bottom-middle" title="Shortcut" content={<span>Press ⌘K for the command palette.</span>} showButton buttonLabel="Learn more" />
            </Row>
          </Spec>
        </Section>

        <Section id="progress-bar" title="Progress Bar" lede="Sizes and label positions.">
          <Spec>
            <div className="sb-grid">
              {(['large', 'medium', 'small'] as const).map((s) => <ProgressBar key={s} size={s} value={65} />)}
              <ProgressBar position="center" value={40} />
              <ProgressBar position="bottom" value={80} />
            </div>
          </Spec>
        </Section>

        <Section id="progress-stepper" title="Progress Stepper" lede="Lined, step and boxed styles.">
          {(['lined', 'step', 'boxed'] as const).map((s) => (
            <Spec key={s} label={s}><ProgressStepper steps={STEPS} style={s} direction="horizontal" showDescription /></Spec>
          ))}
        </Section>

        <Section id="breadcrumb" title="Breadcrumb" lede="Four styles, four separators.">
          <Spec>
            <div className="sb-col">
              {(['link', 'box', 'outlined', 'filled'] as const).map((s, i) => (
                <Breadcrumb key={s} items={CRUMBS} style={s} indicator={(['chevron', 'slash', 'dot', 'arrow'] as const)[i]} />
              ))}
            </div>
          </Spec>
        </Section>

        <Section id="pagination" title="Pagination" lede="Web and mobile patterns.">
          <Spec>
            <div className="sb-col">
              {(['web', 'mobile-items', 'mobile-pages'] as const).map((t) => (
                <Pagination key={t} type={t} defaultPage={3} totalPages={12} totalItems={120} defaultRowsPerPage={10} rowsPerPageOptions={[10, 25, 50]} />
              ))}
            </div>
          </Spec>
        </Section>

        <Section id="side-navigation" title="Side Navigation" lede="Expanded and collapsed rails.">
          <Spec>
            <div className="sb-frame">
              <SideNavigation variant="expanded" activeItem={nav} onNavItemClick={setNav} />
              <SideNavigation variant="collapsed" activeItem={nav} onNavItemClick={setNav} />
            </div>
          </Spec>
        </Section>

        <Section id="accordion" title="Accordion" lede="Outlined, filled and rounded.">
          <Spec>
            <div className="sb-col">
              {(['outlined', 'filled', 'rounded'] as const).map((s) => (
                <Accordion key={s} style={s} title={`Accordion · ${s}`} showBadge showIcon content="Radion is a component library built with React and CSS custom properties." />
              ))}
            </div>
          </Spec>
        </Section>

        <Section id="modal" title="Modal" lede="Default, checklist, form and horizontal layouts.">
          <Spec>
            <Row>
              <ModalCard type="default" title="Confirm action" description="This cannot be undone." confirmLabel="Confirm" cancelLabel="Cancel" />
              <ModalCard type="checklist" title="Before you publish" description="Confirm the following." confirmLabel="Publish" cancelLabel="Back"
                checklistItems={[{ label: 'Review content', checked: true }, { label: 'Check links', checked: false }, { label: 'Preview mobile', checked: false }]} />
              <ModalCard type="form" title="Sign in" description="Enter your credentials." confirmLabel="Sign in" cancelLabel="Cancel" />
              <ModalCard type="default" alignment="horizontal" title="Delete item" description="This permanently deletes the item." confirmLabel="Delete" cancelLabel="Cancel" />
            </Row>
          </Spec>
        </Section>

        <Section id="icons" title="Icons" lede="Lucide, 1.75 stroke — the set Radion components draw from.">
          <Spec>
            <div className="sb-icons">
              {ICONS.map((n) => {
                const I = Lucide[n] as Lucide.LucideIcon
                return <span key={n} title={n}><I size={22} strokeWidth={1.75} /></span>
              })}
            </div>
          </Spec>
        </Section>
      </main>
    </div>
  )
}
