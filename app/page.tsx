import { MenuClient } from '@/components/menu/menu-client'
import { defaultCategoryFor, nairobiTime } from '@/lib/nairobi'

// The menu opens on whichever meal is being served in Nairobi right now.
export const dynamic = 'force-dynamic'

export default function Page() {
  const time = nairobiTime()

  return (
    <MenuClient
      initialCategory={defaultCategoryFor(time.hour)}
      initialTime={time}
    />
  )
}
