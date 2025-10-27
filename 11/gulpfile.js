const gulp = require('gulp');
const connect = require('gulp-connect');

// Локальный сервер
gulp.task('serve', function() {
  connect.server({
    root: 'src',
    livereload: true,
    port: 8080,
    host: '0.0.0.0'
  });
});

// Наблюдение за изменениями
gulp.task('watch', function() {
  gulp.watch('src/*.html').on('change', function(file) {
    gulp.src(file.path).pipe(connect.reload());
  });
  gulp.watch('src/*.css').on('change', function(file) {
    gulp.src(file.path).pipe(connect.reload());
  });
});

// Сборка проекта
gulp.task('build', function() {
  return gulp.src('src/**/*')
    .pipe(gulp.dest('dist'));
});

// Разработка
gulp.task('dev', gulp.parallel('serve', 'watch'));

// Задача по умолчанию
gulp.task('default', gulp.series('dev'));