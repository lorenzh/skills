# Mark a click in cursorless footage

Add a short ring overlay on the browser clip ahead of the visible change. In this example the click position is (640, 360) in source pixels and the effect starts at 2.00 s. The ring is 64 px square with a transparent center.

```sh
ffmpeg -i browser.mp4 -f lavfi -i 'color=c=yellow:s=64x64:r=30' \
  -filter_complex "[1:v]format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*between(hypot(X-31.5,Y-31.5),23,28)'[ring];[0:v][ring]overlay=x=608:y=328:enable='between(t,1.70,2.25)':shortest=1[v]" \
  -map '[v]' -map '0:a?' -c:v libx264 -pix_fmt yuv420p marked.mp4
```

Set `x` and `y` to the click coordinates minus half the ring size. Set the enable interval relative to the browser clip. After joining, inspect a frame before the change and one after it to confirm the cue timing and position.
