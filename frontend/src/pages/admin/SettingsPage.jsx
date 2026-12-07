import AppearanceSettingsCard from '../../components/admin/settings/AppearanceSettingsCard'
import BackupSettingsCard from '../../components/admin/settings/BackupSettingsCard'
import CompanySettingsCard from '../../components/admin/settings/CompanySettingsCard'
import NotificationSettingsCard from '../../components/admin/settings/NotificationSettingsCard'
import RegionalSettingsCard from '../../components/admin/settings/RegionalSettingsCard'
import SecuritySettingsCard from '../../components/admin/settings/SecuritySettingsCard'
import SettingsTabs from '../../components/admin/settings/SettingsTabs'

function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header>
        <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
          Paramètres
        </h1>
        <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
          Gérez les paramètres généraux de la plateforme.
        </p>
      </header>

      <SettingsTabs />

      <div className="mt-[20px] grid gap-[18px] xl:grid-cols-12">
        <CompanySettingsCard />
        <NotificationSettingsCard />
        <SecuritySettingsCard />
        <AppearanceSettingsCard />
        <div className="grid gap-[18px] xl:col-span-5">
          <RegionalSettingsCard />
          <BackupSettingsCard />
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
