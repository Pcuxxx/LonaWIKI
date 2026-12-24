# encoding: utf-8
# =============================================================================
# LonaWiki Beacon 2.0.0
# F9 opens a small in-game menu. Selecting an entry opens that wiki page
# in the user's default browser. The mod never edits game data or saves.
# =============================================================================

module LonaWikiBeacon
  VERSION = "2.0.0"
  BASE_URL = "https://pcuxxx.github.io/LonaWIKI/"
  HOTKEY = :F9

  PAGES = {
    :home => BASE_URL,
    :quests => BASE_URL + "quests",
    :map => BASE_URL + "map",
    :characters => BASE_URL + "characters",
    :builds => BASE_URL + "builds",
    :equipment => BASE_URL + "equipment",
    :mechanics => BASE_URL + "mechanics"
  }

  def self.open_page(page)
    url = PAGES[page] || BASE_URL
    begin
      shell = Win32API.new("shell32", "ShellExecuteA", "lppppl", "l")
      result = shell.call(0, "open", url, "", "", 1)
      return if result && result > 32
    rescue StandardError, ScriptError
      # Fall back to the Windows command below if Win32API is unavailable.
    end
    begin
      system("cmd.exe", "/c", "start", "", url)
    rescue StandardError
      # A browser launch failure must never break the game loop.
    end
  end
end

class Window_LonaWikiBeaconHelp < Window_Base
  def initialize(x, y, width)
    super(x, y, width, fitting_height(2))
    refresh
  end

  def refresh
    contents.clear
    draw_text(contents.rect, "Архив Ноэра — выберите раздел. Сайт откроется в системном браузере.", 1)
  end
end

class Window_LonaWikiBeaconCommand < Window_Command
  def initialize(x, y)
    super(x, y)
  end

  def window_width
    340
  end

  def visible_line_number
    7
  end

  def make_command_list
    add_command("Главная архива", :home)
    add_command("Квесты и прохождение", :quests)
    add_command("Карта острова", :map)
    add_command("Персонажи", :characters)
    add_command("Билды", :builds)
    add_command("Снаряжение", :equipment)
    add_command("Механики", :mechanics)
  end
end

class Scene_LonaWikiBeacon < Scene_MenuBase
  def start
    super
    help_width = 420
    help_x = (Graphics.width - help_width) / 2
    help_y = (Graphics.height - 300) / 2
    @help_window = Window_LonaWikiBeaconHelp.new(help_x, help_y, help_width)
    @command_window = Window_LonaWikiBeaconCommand.new(
      (Graphics.width - 340) / 2,
      @help_window.y + @help_window.height
    )
    @command_window.set_handler(:home, method(:open_home))
    @command_window.set_handler(:quests, method(:open_quests))
    @command_window.set_handler(:map, method(:open_map))
    @command_window.set_handler(:characters, method(:open_characters))
    @command_window.set_handler(:builds, method(:open_builds))
    @command_window.set_handler(:equipment, method(:open_equipment))
    @command_window.set_handler(:mechanics, method(:open_mechanics))
    @command_window.set_handler(:cancel, method(:return_scene))
  end

  def open_page(key)
    Sound.play_ok
    LonaWikiBeacon.open_page(key)
    return_scene
  end

  def open_home; open_page(:home); end
  def open_quests; open_page(:quests); end
  def open_map; open_page(:map); end
  def open_characters; open_page(:characters); end
  def open_builds; open_page(:builds); end
  def open_equipment; open_page(:equipment); end
  def open_mechanics; open_page(:mechanics); end
end

class Scene_Map
  unless method_defined?(:lonawiki_beacon_original_update)
    alias_method :lonawiki_beacon_original_update, :update
  end

  def update
    lonawiki_beacon_original_update
    return unless Input.trigger?(LonaWikiBeacon::HOTKEY)
    return if $game_message && $game_message.visible
    SceneManager.call(Scene_LonaWikiBeacon)
  end
end
