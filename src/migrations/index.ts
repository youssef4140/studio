import * as migration_20260930_104142_initial from './20260930_104142_initial';
import * as migration_20261001_144437_remove_block_style_and_folder_theme_fields from './20261001_144437_remove_block_style_and_folder_theme_fields';
import * as migration_20261001_154120_articles_layout_seo_popup from './20261001_154120_articles_layout_seo_popup';
import * as migration_20261001_160551_ptoc_article_blocks from './20261001_160551_ptoc_article_blocks';
import * as migration_20261001_181654_remove_hero_faq_entity_list from './20261001_181654_remove_hero_faq_entity_list';
import * as migration_20261001_183635_remove_faq_tny from './20261001_183635_remove_faq_tny';
import * as migration_20261001_184149_tny_article_blocks from './20261001_184149_tny_article_blocks';
import * as migration_20261001_185816_remove_article_plain_editor from './20261001_185816_remove_article_plain_editor';
import * as migration_20261001_185823_body_text_blocks from './20261001_185823_body_text_blocks';
import * as migration_20261005_131115_ptoc_page_blocks from './20261005_131115_ptoc_page_blocks';
import * as migration_20261007_144105_ptoc_text_editor_on_pages from './20261007_144105_ptoc_text_editor_on_pages';
import * as migration_20261012_152941_add_cob_hero_blocks from './20261012_152941_add_cob_hero_blocks';
import * as migration_20261012_154428_add_cob_features_blocks from './20261012_154428_add_cob_features_blocks';
import * as migration_20261012_154840_add_cob_about_blocks from './20261012_154840_add_cob_about_blocks';
import * as migration_20261012_155211_add_cob_testimonial_blocks from './20261012_155211_add_cob_testimonial_blocks';
import * as migration_20261012_155351_add_cob_cta_blocks from './20261012_155351_add_cob_cta_blocks';
import * as migration_20261012_155540_add_cob_program_blocks from './20261012_155540_add_cob_program_blocks';
import * as migration_20261012_155735_add_cob_location_blocks from './20261012_155735_add_cob_location_blocks';
import * as migration_20261012_155920_add_cob_services_blocks from './20261012_155920_add_cob_services_blocks';
import * as migration_20261019_181253_restore_cloudinary_folder from './20261019_181253_restore_cloudinary_folder';
import * as migration_20261028_181615_add_tny_service_blocks from './20261028_181615_add_tny_service_blocks';
import * as migration_20261028_183143_add_is_template from './20261028_183143_add_is_template';
import * as migration_20261105_190951_import_keys from './20261105_190951_import_keys';
import * as migration_20261110_174356_remove_programs_folder from './20261110_174356_remove_programs_folder';
import * as migration_20261110_190000_move_programs_to_services from './20261110_190000_move_programs_to_services';
import * as migration_20261202_154732_add_cob_article_blocks from './20261202_154732_add_cob_article_blocks';
import * as migration_20261203_013343_add_ptoc_info_list_image from './20261203_013343_add_ptoc_info_list_image';

export const migrations = [
  {
    up: migration_20260930_104142_initial.up,
    down: migration_20260930_104142_initial.down,
    name: '20260930_104142_initial',
  },
  {
    up: migration_20261001_144437_remove_block_style_and_folder_theme_fields.up,
    down: migration_20261001_144437_remove_block_style_and_folder_theme_fields.down,
    name: '20261001_144437_remove_block_style_and_folder_theme_fields',
  },
  {
    up: migration_20261001_154120_articles_layout_seo_popup.up,
    down: migration_20261001_154120_articles_layout_seo_popup.down,
    name: '20261001_154120_articles_layout_seo_popup',
  },
  {
    up: migration_20261001_160551_ptoc_article_blocks.up,
    down: migration_20261001_160551_ptoc_article_blocks.down,
    name: '20261001_160551_ptoc_article_blocks',
  },
  {
    up: migration_20261001_181654_remove_hero_faq_entity_list.up,
    down: migration_20261001_181654_remove_hero_faq_entity_list.down,
    name: '20261001_181654_remove_hero_faq_entity_list',
  },
  {
    up: migration_20261001_183635_remove_faq_tny.up,
    down: migration_20261001_183635_remove_faq_tny.down,
    name: '20261001_183635_remove_faq_tny',
  },
  {
    up: migration_20261001_184149_tny_article_blocks.up,
    down: migration_20261001_184149_tny_article_blocks.down,
    name: '20261001_184149_tny_article_blocks',
  },
  {
    up: migration_20261001_185816_remove_article_plain_editor.up,
    down: migration_20261001_185816_remove_article_plain_editor.down,
    name: '20261001_185816_remove_article_plain_editor',
  },
  {
    up: migration_20261001_185823_body_text_blocks.up,
    down: migration_20261001_185823_body_text_blocks.down,
    name: '20261001_185823_body_text_blocks',
  },
  {
    up: migration_20261005_131115_ptoc_page_blocks.up,
    down: migration_20261005_131115_ptoc_page_blocks.down,
    name: '20261005_131115_ptoc_page_blocks',
  },
  {
    up: migration_20261007_144105_ptoc_text_editor_on_pages.up,
    down: migration_20261007_144105_ptoc_text_editor_on_pages.down,
    name: '20261007_144105_ptoc_text_editor_on_pages',
  },
  {
    up: migration_20261012_152941_add_cob_hero_blocks.up,
    down: migration_20261012_152941_add_cob_hero_blocks.down,
    name: '20261012_152941_add_cob_hero_blocks',
  },
  {
    up: migration_20261012_154428_add_cob_features_blocks.up,
    down: migration_20261012_154428_add_cob_features_blocks.down,
    name: '20261012_154428_add_cob_features_blocks',
  },
  {
    up: migration_20261012_154840_add_cob_about_blocks.up,
    down: migration_20261012_154840_add_cob_about_blocks.down,
    name: '20261012_154840_add_cob_about_blocks',
  },
  {
    up: migration_20261012_155211_add_cob_testimonial_blocks.up,
    down: migration_20261012_155211_add_cob_testimonial_blocks.down,
    name: '20261012_155211_add_cob_testimonial_blocks',
  },
  {
    up: migration_20261012_155351_add_cob_cta_blocks.up,
    down: migration_20261012_155351_add_cob_cta_blocks.down,
    name: '20261012_155351_add_cob_cta_blocks',
  },
  {
    up: migration_20261012_155540_add_cob_program_blocks.up,
    down: migration_20261012_155540_add_cob_program_blocks.down,
    name: '20261012_155540_add_cob_program_blocks',
  },
  {
    up: migration_20261012_155735_add_cob_location_blocks.up,
    down: migration_20261012_155735_add_cob_location_blocks.down,
    name: '20261012_155735_add_cob_location_blocks',
  },
  {
    up: migration_20261012_155920_add_cob_services_blocks.up,
    down: migration_20261012_155920_add_cob_services_blocks.down,
    name: '20261012_155920_add_cob_services_blocks',
  },
  {
    up: migration_20261019_181253_restore_cloudinary_folder.up,
    down: migration_20261019_181253_restore_cloudinary_folder.down,
    name: '20261019_181253_restore_cloudinary_folder',
  },
  {
    up: migration_20261028_181615_add_tny_service_blocks.up,
    down: migration_20261028_181615_add_tny_service_blocks.down,
    name: '20261028_181615_add_tny_service_blocks',
  },
  {
    up: migration_20261028_183143_add_is_template.up,
    down: migration_20261028_183143_add_is_template.down,
    name: '20261028_183143_add_is_template',
  },
  {
    up: migration_20261105_190951_import_keys.up,
    down: migration_20261105_190951_import_keys.down,
    name: '20261105_190951_import_keys',
  },
  {
    up: migration_20261110_174356_remove_programs_folder.up,
    down: migration_20261110_174356_remove_programs_folder.down,
    name: '20261110_174356_remove_programs_folder',
  },
  {
    up: migration_20261110_190000_move_programs_to_services.up,
    down: migration_20261110_190000_move_programs_to_services.down,
    name: '20261110_190000_move_programs_to_services',
  },
  {
    up: migration_20261202_154732_add_cob_article_blocks.up,
    down: migration_20261202_154732_add_cob_article_blocks.down,
    name: '20261202_154732_add_cob_article_blocks',
  },
  {
    up: migration_20261203_013343_add_ptoc_info_list_image.up,
    down: migration_20261203_013343_add_ptoc_info_list_image.down,
    name: '20261203_013343_add_ptoc_info_list_image'
  },
];
