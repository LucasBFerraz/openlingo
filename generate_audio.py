from gtts import gTTS
import os

# Pasta de destino
output_dir = "apps/web/public/audio"
os.makedirs(output_dir, exist_ok=True)

# Áudio em inglês - "Hello"
tts_en = gTTS("Hello", lang="en")
tts_en.save(os.path.join(output_dir, "hello.mp3"))
print("✅ hello.mp3 gerado com sucesso!")

# Áudio em chinês - "你好" (Ni Hao)
tts_zh = gTTS("你好", lang="zh-cn")
tts_zh.save(os.path.join(output_dir, "nihao.mp3"))
print("✅ nihao.mp3 gerado com sucesso!")