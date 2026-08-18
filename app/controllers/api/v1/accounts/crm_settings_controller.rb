class Api::V1::Accounts::CrmSettingsController < Api::V1::Accounts::BaseController
  def show
    render json: settings
  end

  def update
    crm_settings_params.each do |key, value|
      setting = Current.account.crm_settings.find_or_initialize_by(key: key)
      setting.value = value
      setting.save!
    end

    render json: settings
  end

  private

  def settings
    Current.account.crm_settings.pluck(:key, :value).to_h
  end

  def crm_settings_params
    params.require(:crm_settings).permit(
      :kanban_url,
      :cadastros_url,
      :agentes_url
    )
  end
end
