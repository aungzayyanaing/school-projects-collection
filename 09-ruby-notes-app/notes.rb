# 📝 Notes App — Ruby (saves to notes.txt)
# Run:  ruby notes.rb add "Buy a new notebook"
#       ruby notes.rb list
#       ruby notes.rb search notebook
FILE = File.join(__dir__, 'notes.txt')
File.write(FILE, '') unless File.exist?(FILE)

def notes
  File.readlines(FILE, chomp: true).map(&:scrub).reject(&:empty?)
end

case ARGV[0]
when 'add'
  text = ARGV[1..].join(' ').strip
  abort '⚠️  Usage: ruby notes.rb add "your note"' if text.empty?
  File.open(FILE, 'a') { |f| f.puts(text) }
  puts "✅ Saved: #{text}"
when 'search'
  keyword = ARGV[1..].join(' ').strip.downcase
  abort '⚠️  Usage: ruby notes.rb search <keyword>' if keyword.empty?
  found = notes.select { |n| n.downcase.include?(keyword) }
  puts found.empty? ? '🔍 No matches.' : found.map { |n| "  📌 #{n}" }
when 'list'
  puts '📝 My Notes'
  puts notes.empty? ? '  (empty)' : notes.each_with_index.map { |n, i| "  #{i + 1}. #{n}" }
else
  abort 'Usage: ruby notes.rb [add|list|search]'
end
