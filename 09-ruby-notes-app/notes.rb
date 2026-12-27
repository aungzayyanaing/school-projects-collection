# 📝 Notes App — Ruby (saves to notes.txt)
# Run:  ruby notes.rb add "Buy a new notebook"
#       ruby notes.rb list
#       ruby notes.rb search notebook
FILE = File.join(__dir__, 'notes.txt')
begin
  File.write(FILE, '') unless File.exist?(FILE) || ARGV[0] != 'add'
rescue SystemCallError
  abort '⚠️  Could not create notes.txt. Nothing was changed.'
end

def notes
  return [] unless File.exist?(FILE)
  File.readlines(FILE, chomp: true).map(&:scrub).reject(&:empty?)
rescue SystemCallError
  abort '⚠️  Could not read notes.txt. Nothing was changed.'
end

case ARGV[0]
when 'add'
  text = ARGV[1..].join(' ').scrub.strip
  abort '⚠️  Usage: ruby notes.rb add "your note"' if text.empty?
  abort 'Notes must be a single line.' if text.include?("\n") || text.include?("\r")
  begin
    needs_newline = File.size(FILE).positive? &&
                    File.binread(FILE, 1, File.size(FILE) - 1) != "\n"
    File.open(FILE, 'a') do |f|
      f.puts if needs_newline
      f.puts(text)
    end
  rescue SystemCallError
    abort '⚠️  Could not save the note to notes.txt.'
  end
  puts "✅ Saved: #{text}"
when 'search'
  keyword = ARGV[1..].join(' ').scrub.strip.downcase
  abort '⚠️  Usage: ruby notes.rb search <keyword>' if keyword.empty?
  found = notes.select { |n| n.downcase.include?(keyword) }
  puts found.empty? ? '🔍 No matches.' : found.map { |n| "  📌 #{n}" }
when 'list'
  abort 'Usage: ruby notes.rb list' if ARGV.length > 1
  puts '📝 My Notes'
  puts notes.empty? ? '  (empty)' : notes.each_with_index.map { |n, i| "  #{i + 1}. #{n}" }
else
  abort 'Usage: ruby notes.rb [add|list|search]'
end
