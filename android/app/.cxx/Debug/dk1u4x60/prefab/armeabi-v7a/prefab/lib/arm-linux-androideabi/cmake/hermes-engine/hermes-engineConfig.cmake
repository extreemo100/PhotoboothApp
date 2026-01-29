if(NOT TARGET hermes-engine::libhermes)
add_library(hermes-engine::libhermes SHARED IMPORTED)
set_target_properties(hermes-engine::libhermes PROPERTIES
    IMPORTED_LOCATION "C:/Users/DELL/.gradle/caches/8.10.2/transforms/44b2149a397e69fe5a1ff3e201ca9151/transformed/jetified-hermes-android-0.76.0-debug/prefab/modules/libhermes/libs/android.armeabi-v7a/libhermes.so"
    INTERFACE_INCLUDE_DIRECTORIES "C:/Users/DELL/.gradle/caches/8.10.2/transforms/44b2149a397e69fe5a1ff3e201ca9151/transformed/jetified-hermes-android-0.76.0-debug/prefab/modules/libhermes/include"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

