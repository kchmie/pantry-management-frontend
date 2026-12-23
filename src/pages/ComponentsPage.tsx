import { useState, type ReactNode } from 'react'
import { Moon, Plus, ScanBarcode, Sun } from 'lucide-react'
import {
  Alert,
  Button,
  Checkbox,
  ConfirmDialog,
  DateField,
  ExpiryBadge,
  ProductCard,
  QuantityInput,
  SearchInput,
  Select,
  ShoppingListCard,
  ShoppingListItem,
  StatCard,
  TextInput,
  Toast,
  type ExpiryDateType,
} from '../components'

const CATEGORIES = [
  { value: 'dairy', label: 'Nabiał i napoje roślinne' },
  { value: 'produce', label: 'Warzywa i owoce' },
  { value: 'dry', label: 'Produkty sypkie' },
  { value: 'bakery', label: 'Pieczywo' },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-s16 rounded-16 border border-border-subtle bg-background-surface p-s20">
      <h2 className="text-heading-section text-text-primary">{title}</h2>
      {children}
    </section>
  )
}

export function ComponentsPage() {
  const [dark, setDark] = useState(false)
  const [searchValue, setSearchValue] = useState('Jogurt')
  const [category, setCategory] = useState('dairy')
  const [amount, setAmount] = useState('1')
  const [unit, setUnit] = useState('szt.')
  const [dateType, setDateType] = useState<ExpiryDateType>('use_by')
  const [dateValue, setDateValue] = useState('2026-12-20')
  const [checkedDemo, setCheckedDemo] = useState(true)
  const [item1Bought, setItem1Bought] = useState(false)
  const [item2Bought, setItem2Bought] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [toastVisible, setToastVisible] = useState(true)

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
  }

  return (
    <div className="mx-auto flex w-full max-w-[1060px] flex-col gap-s24 px-s16 py-s24 md:px-s32 md:py-s32">
      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <h1 className="text-heading-screen text-text-primary">
            Biblioteka komponentów
          </h1>
        </div>

        <Button
          variant="secondary"
          icon={dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          onClick={toggleTheme}
        >
          {dark ? 'Tryb jasny' : 'Tryb ciemny'}
        </Button>
      </header>

      <Section title="Przycisk (główny i drugorzędny)">
        <div className="flex flex-wrap items-center gap-3">
          <Button icon={<Plus className="size-4" />}>Dodaj produkt</Button>
          <Button icon={<Plus className="size-4" />} disabled>
            Wyłączony
          </Button>
          <Button loading loadingText="Zapisywanie...">
            Dodaj produkt
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" icon={<ScanBarcode className="size-4" />}>
            Skanuj kod
          </Button>
          <Button variant="secondary" icon={<ScanBarcode className="size-4" />} disabled>
            Skanuj kod
          </Button>
          <Button variant="danger">Usuń listę</Button>
        </div>
      </Section>

      <Section title="Pole wyszukiwania">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <SearchInput placeholder="Np. jogurt, jabłka" />
          <SearchInput
            value={searchValue}
            onChange={setSearchValue}
            placeholder="Np. jogurt, jabłka"
          />
        </div>
      </Section>

      <Section title="Pole tekstowe">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <TextInput label="Nazwa produktu" placeholder="Np. Jogurt naturalny" />
          <TextInput
            label="Nazwa produktu"
            defaultValue="Mleko owsiane"
            placeholder="Np. Jogurt naturalny"
          />
          <TextInput
            label="Nazwa produktu"
            placeholder="Wpisz nazwę..."
            error="Podaj nazwę produktu"
          />
          <TextInput
            label="Kod kreskowy"
            defaultValue="5900512320102"
            disabled
          />
        </div>
      </Section>

      <Section title="Pole wyboru">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Select
            label="Kategoria"
            placeholder="Wybierz kategorię"
            defaultValue=""
            options={CATEGORIES}
          />
          <Select
            label="Kategoria"
            value={category}
            onChange={setCategory}
            options={CATEGORIES}
          />
          <Select
            label="Kategoria"
            placeholder="Wybierz kategorię"
            defaultValue=""
            error="Wybierz kategorię z listy"
            options={CATEGORIES}
          />
          <Select
            label="Kategoria"
            defaultValue="dairy"
            disabled
            options={CATEGORIES}
          />
        </div>
      </Section>

      <Section title="Pole ilości">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <QuantityInput
            amount={amount}
            unit={unit}
            onAmountChange={setAmount}
            onUnitChange={setUnit}
          />
          <QuantityInput
            amount="0"
            unit="szt."
            error="Ilość musi być większa od zera"
            onAmountChange={() => {}}
            onUnitChange={() => {}}
          />
          <QuantityInput
            amount="500"
            unit="g"
            disabled
            onAmountChange={() => {}}
            onUnitChange={() => {}}
          />
        </div>
      </Section>

      <Section title="Pole daty">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <DateField
            type={dateType}
            date={dateValue}
            onTypeChange={setDateType}
            onDateChange={setDateValue}
          />
          <DateField
            type="best_before"
            date="2027-03-15"
            onTypeChange={() => {}}
            onDateChange={() => {}}
          />
          <DateField
            type="none"
            date=""
            onTypeChange={() => {}}
            onDateChange={() => {}}
          />
        </div>
      </Section>

      <Section title="Checkbox">
        <div className="flex flex-wrap items-center gap-6">
          <Checkbox label="Niezaznaczony" checked={false} onChange={() => {}} />
          <Checkbox
            label="Zaznaczony (interaktywny)"
            checked={checkedDemo}
            onChange={setCheckedDemo}
          />
          <Checkbox label="Wyłączony" checked={false} disabled onChange={() => {}} />
        </div>
      </Section>

      <Section title="Etykieta terminu">
        <div className="flex flex-wrap items-center gap-3">
          <ExpiryBadge status="soon" label="Termin jutro" />
          <ExpiryBadge status="expired" label="Po terminie" />
          <ExpiryBadge status="fresh" label="Termin 24.12" />
          <ExpiryBadge status="none" label="Bez terminu" />
        </div>
      </Section>

      <Section title="Karta produktu">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <ProductCard
            name="Jogurt naturalny"
            quantity="2 szt."
            location="Lodówka"
            expiryStatus="soon"
            expiryLabel="Termin jutro"
          />
          <ProductCard
            name="Szpinak baby"
            quantity="1 opak."
            location="Lodówka"
            expiryStatus="expired"
            expiryLabel="Po terminie"
          />
          <ProductCard
            name="Kasza gryczana"
            quantity="500 g"
            location="Szafka"
            expiryStatus="fresh"
            expiryLabel="Termin 15.03"
          />
        </div>
      </Section>

      <Section title="Karta listy zakupów i pozycja zakupowa">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ShoppingListCard
            name="Zakupy tygodniowe"
            totalCount={7}
            boughtCount={2}
            onClick={() => {}}
          />
          <div className="flex flex-col gap-3">
            <ShoppingListItem
              name="Mleko owsiane"
              details={item1Bought ? '2 l · Kupione' : '2 l · Nabiał i napoje roślinne'}
              bought={item1Bought}
              onToggle={setItem1Bought}
              onEdit={() => {}}
              onMoveToPantry={() => {}}
            />
            <ShoppingListItem
              name="Jogurt grecki"
              details={item2Bought ? '400 g · Kupione' : '400 g · Nabiał'}
              bought={item2Bought}
              onToggle={setItem2Bought}
              onEdit={() => {}}
              onMoveToPantry={() => {}}
            />
          </div>
        </div>
      </Section>

      <Section title="Komunikat i Toast">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Alert
            variant="success"
            title="Uzupełniono z bazy produktów"
            description="Kod 5900512320102. Sprawdź dane i wybierz termin ważności."
          />
          <Alert
            variant="warning"
            title="Nie znaleziono kodu w bazie"
            description="Kod 5909991200451 nie ma dopasowania. Uzupełnij pola ręcznie."
          />
          <Alert
            variant="danger"
            title="Nie udało się pobrać danych"
            description="Sprawdź połączenie z internetem i spróbuj ponownie."
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {toastVisible ? (
            <Toast
              variant="success"
              message="Dodano Jogurt grecki do spiżarni"
              onClose={() => setToastVisible(false)}
            />
          ) : (
            <Button variant="secondary" onClick={() => setToastVisible(true)}>
              Pokaż toast
            </Button>
          )}
          <Toast
            variant="error"
            message="Nie udało się zapisać zmian"
            onClose={() => {}}
          />
        </div>
      </Section>

      <Section title="Karta statystyki">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <StatCard
            label="Uratowane przed terminem"
            value="14 produktów"
            trend="+3 względem listopada"
            trendDirection="positive"
            description="Zużyte w 3 dni przed upływem terminu"
          />
          <StatCard
            label="Zmarnowana żywność"
            value="2 produkty"
            trend="-1 względem listopada"
            trendDirection="negative"
            description="Oznaczone jako wyrzucone w tym miesiącu"
          />
        </div>
      </Section>

      <Section title="Dialog potwierdzenia">
        <div className="flex flex-col items-start gap-4">
          <ConfirmDialog
            open
            inline
            title="Usunąć listę zakupów?"
            description="Ta operacja jest nieodwracalna. Lista „Zakupy tygodniowe” i wszystkie jej pozycje zostaną trwale usunięte."
            confirmLabel="Usuń listę"
            onCancel={() => {}}
            onConfirm={() => {}}
          />

          <Button variant="secondary" onClick={() => setDialogOpen(true)}>
            Otwórz jako modal
          </Button>
        </div>

        <ConfirmDialog
          open={dialogOpen}
          title="Usunąć listę zakupów?"
          description="Ta operacja jest nieodwracalna. Lista „Zakupy tygodniowe” i wszystkie jej pozycje zostaną trwale usunięte."
          confirmLabel="Usuń listę"
          onCancel={() => setDialogOpen(false)}
          onConfirm={() => setDialogOpen(false)}
        />
      </Section>
    </div>
  )
}
