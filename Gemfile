# frozen_string_literal: true

source "https://rubygems.org"

gem "jekyll", "~> 4.3"

# Retirés des gems par défaut depuis Ruby 3.4, mais encore requis par Jekyll 4.3.
gem "bigdecimal"
gem "csv"
gem "base64"
gem "logger"

group :test do
  gem "html-proofer", "~> 4.4"
end

platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.1.1", :platforms => [:mingw, :x64_mingw, :mswin]
