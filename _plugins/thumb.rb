# {{ "/assets/img/photo.jpg" | thumb }} gives the small WebP copy of an image, or the
# image itself when there is none. scripts/make_thumbs.py makes the copies.
# The name holds a hash of the original, so a replaced image never shows an old copy.
require 'digest/md5'

module Jekyll
  module Thumb
    CACHE = {}

    def thumb(path)
      source = path.to_s.sub(%r{\A/}, '')
      return path unless source.match?(/\.(jpe?g|png|webp)\z/i) && File.file?(source)

      small = CACHE[[source, File.mtime(source)]] ||= begin
        "assets/thumbs/#{File.basename(source, '.*').gsub(/[^A-Za-z0-9_-]+/, '-')}-#{Digest::MD5.file(source).hexdigest[0, 10]}.webp"
      end
      File.file?(small) ? "/#{small}" : path
    end
  end
end

Liquid::Template.register_filter(Jekyll::Thumb)
