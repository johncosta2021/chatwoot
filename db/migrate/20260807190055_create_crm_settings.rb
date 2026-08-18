class CreateCrmSettings < ActiveRecord::Migration[7.1]
  def change
    create_table :crm_settings do |t|
      t.references :account, null: false, foreign_key: true
      t.string :key, null: false
      t.text :value

      t.timestamps
    end

    add_index :crm_settings, [:account_id, :key], unique: true
  end
end
