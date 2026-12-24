# Exposes the bibliography to Liquid as site.data.publication_index, so the
# site-wide search index (search-index.json) can list every paper.
# Liquid cannot read BibTeX itself.
require 'bibtex'

module Jekyll
  class PublicationIndex < Generator
    safe true
    priority :high

    def generate(site)
      scholar = site.config['scholar'] || {}
      file = File.join(site.source, scholar['source'].to_s.sub(%r{\A/}, ''), scholar['bibliography'] || 'papers.bib')
      return unless File.file?(file)

      source = File.read(file, encoding: 'UTF-8').sub(/\A---\s*\n---\s*\n/, '')
      entries = BibTeX.parse(source).select { |e| e.is_a?(BibTeX::Entry) }
      site.data['publication_index'] = entries.map do |e|
        {
          'key' => e.key.to_s,
          'title' => plain(e[:title]),
          'authors' => plain(e[:author]).split(' and ').map { |a| a.split(', ', 2).reverse.join(' ') }.join(', '),
          'venue' => plain(e[:abbr]),
          'year' => plain(e[:year])
        }
      end
    end

    private

    def plain(value)
      value.to_s.gsub(/[{}*†‡§¶‖&^\\]/, '').gsub(/\s+/, ' ').strip
    end
  end
end
