# Exposes the bibliography to Liquid as site.data.publication_index, so the
# site-wide search index (search-index.json) can list every paper.
# Liquid cannot read BibTeX itself.
require 'bibtex'

module Jekyll
  class PublicationIndex < Generator
    safe true
    priority :high

    MONTHS = %w[jan feb mar apr may jun jul aug sep oct nov dec].freeze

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
          'year' => plain(e[:year]),
          'preview' => e[:preview].to_s,
          'award' => plain(e[:award_name]),
          'date' => plain(e[:year]).to_i * 100 + (MONTHS.index(plain(e[:month]).downcase[0, 3]) || 0) + 1,
          'lab' => plain(e[:author]).include?('Karray') # written with the CPAMI director
        }
      end
      # Newest lab papers for the homepage; a new entry in papers.bib shows up by itself.
      site.data['lab_papers'] = site.data['publication_index'].select { |e| e['lab'] }.each_with_index.sort_by { |e, i| [-e['date'], i] }.map(&:first)
    end

    private

    def plain(value)
      value.to_s.gsub(/[{}*†‡§¶‖&^\\]/, '').gsub(/\s+/, ' ').strip
    end
  end
end
