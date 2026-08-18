class CrmSetting < ApplicationRecord
  belongs_to :account

  validates :key, presence: true
  validates :key, uniqueness: { scope: :account_id }
end
