Pod::Spec.new do |s|
  s.name = 'CapacitorGamecenterLocal'
  s.version = '0.2.0'
  s.summary = 'Game Center sign-in, saved games and leaderboards'
  s.license = 'MIT'
  s.homepage = 'https://github.com/ReallygoodgamesLLC'
  s.author = 'Really Good Game'
  s.source = { :git => 'https://github.com/ReallygoodgamesLLC/local.git', :tag => s.version.to_s }
  s.source_files = 'ios/Plugin/**/*.{swift,h,m}'
  s.ios.deployment_target = '15.0'
  s.dependency 'Capacitor'
  s.swift_version = '5.1'
  s.frameworks = 'GameKit'
  s.dependency 'FirebaseAuth', '~> 11.0'   # Firebase sign-in with Game Center
  s.static_framework = true
end
