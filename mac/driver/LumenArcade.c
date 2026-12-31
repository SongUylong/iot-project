/* The microphone "Lumen Arcade" in the sound list of the Mac. It has 2 ends: apps read from "Lumen Arcade", and the Lumen helper writes the robot's sound into the hidden "Lumen Arcade Feed".
   Both ends share one clock and one ring of sound. Nothing written lately = silence, so an app never gets stuck. 48 kHz, 1 channel. No settings, no files, no network. */
#include <CoreAudio/AudioServerPlugIn.h>
#include <mach/mach_time.h>
#include <pthread.h>
#include <stdatomic.h>
#include <string.h>
#define NAME CFSTR("Lumen Arcade")
#define FEED CFSTR("Lumen Arcade Feed")
#define UID_MIC CFSTR("LumenArcade_Mic")
#define UID_FEED CFSTR("LumenArcade_Feed")
enum { PLUGIN = kAudioObjectPlugInObject, MIC = 2, MIC_STREAM = 3, FEED_DEV = 4, FEED_STREAM = 5, RING = 65536, PERIOD = 16384 };
static const Float64 RATE = 48000; static AudioServerPlugInHostRef gHost; static pthread_mutex_t gLock = PTHREAD_MUTEX_INITIALIZER; static UInt32 gRefs = 1, gRun[2]; static Float64 gTicks; static UInt64 gAnchor; static Float32 gRing[RING]; static _Atomic SInt64 gEnd = -1, gFrom = 0;
static bool isDev(AudioObjectID o) { return o == MIC || o == FEED_DEV; } static bool isStream(AudioObjectID o) { return o == MIC_STREAM || o == FEED_STREAM; }
static AudioStreamBasicDescription fmt(void) { AudioStreamBasicDescription f = { RATE, kAudioFormatLinearPCM, kAudioFormatFlagIsFloat | kAudioFormatFlagsNativeEndian | kAudioFormatFlagIsPacked, 4, 1, 4, 1, 32, 0 }; return f; }
/* ---------- the object itself ---------- */
static HRESULT q(void *d, REFIID id, LPVOID *out); static ULONG addRef(void *d) { (void)d; pthread_mutex_lock(&gLock); ULONG r = ++gRefs; pthread_mutex_unlock(&gLock); return r; } static ULONG rel(void *d) { (void)d; pthread_mutex_lock(&gLock); ULONG r = gRefs ? --gRefs : 0; pthread_mutex_unlock(&gLock); return r; }
static OSStatus init(AudioServerPlugInDriverRef d, AudioServerPlugInHostRef h) { (void)d; gHost = h; struct mach_timebase_info t; mach_timebase_info(&t); gTicks = 1e9 / RATE * t.denom / t.numer; gAnchor = mach_absolute_time(); return 0; }
static OSStatus noDev(AudioServerPlugInDriverRef d, CFDictionaryRef a, const AudioServerPlugInClientInfo *c, AudioObjectID *o) { (void)d; (void)a; (void)c; (void)o; return kAudioHardwareUnsupportedOperationError; }
static OSStatus noDestroy(AudioServerPlugInDriverRef d, AudioObjectID o) { (void)d; (void)o; return kAudioHardwareUnsupportedOperationError; }
static OSStatus client(AudioServerPlugInDriverRef d, AudioObjectID o, const AudioServerPlugInClientInfo *c) { (void)d; (void)c; return isDev(o) ? 0 : kAudioHardwareBadObjectError; }
static OSStatus config(AudioServerPlugInDriverRef d, AudioObjectID o, UInt64 a, void *i) { (void)d; (void)a; (void)i; return isDev(o) ? 0 : kAudioHardwareBadObjectError; }
/* ---------- what it can say about itself: size when out is NULL, else the value ---------- */
#define PUT(T, v) do { T x_ = (v); need = sizeof(T); if (out) { if (room < need) return kAudioHardwareBadPropertySizeError; memcpy(out, &x_, need); } } while (0)
#define STR(s) do { need = sizeof(CFStringRef); if (out) { if (room < need) return kAudioHardwareBadPropertySizeError; *(CFStringRef *)out = CFRetain(s); } } while (0)
#define LIST(T, n, ...) do { T l_[] = { __VA_ARGS__ }; UInt32 c_ = (n); need = c_ * sizeof(T); if (out) { if (room < need) need = room / sizeof(T) * sizeof(T); memcpy(out, l_, need); } } while (0)
static OSStatus tell(AudioObjectID o, const AudioObjectPropertyAddress *a, UInt32 qn, const void *qd, UInt32 room, UInt32 *got, void *out) {
  UInt32 need = 0; const bool mic = o == MIC || o == MIC_STREAM, in = a->mScope == kAudioObjectPropertyScopeInput, ot = a->mScope == kAudioObjectPropertyScopeOutput, mine = (mic && !ot) || (!mic && !in);
  if (o == PLUGIN) switch (a->mSelector) {
    case kAudioObjectPropertyBaseClass: PUT(AudioClassID, kAudioObjectClassID); break; case kAudioObjectPropertyClass: PUT(AudioClassID, kAudioPlugInClassID); break; case kAudioObjectPropertyOwner: PUT(AudioObjectID, kAudioObjectUnknown); break;
    case kAudioObjectPropertyManufacturer: STR(CFSTR("Lumen")); break; case kAudioObjectPropertyOwnedObjects: case kAudioPlugInPropertyDeviceList: LIST(AudioObjectID, 2, MIC, FEED_DEV); break; case kAudioPlugInPropertyBoxList: need = 0; break;
    case kAudioPlugInPropertyTranslateUIDToBox: PUT(AudioObjectID, kAudioObjectUnknown); break; case kAudioPlugInPropertyResourceBundle: STR(CFSTR("")); break;
    case kAudioPlugInPropertyTranslateUIDToDevice: { AudioObjectID r = kAudioObjectUnknown; if (out && qn == sizeof(CFStringRef) && qd) { CFStringRef u = *(CFStringRef *)qd; r = CFEqual(u, UID_MIC) ? MIC : CFEqual(u, UID_FEED) ? FEED_DEV : kAudioObjectUnknown; } PUT(AudioObjectID, r); break; }
    default: return kAudioHardwareUnknownPropertyError; }
  else if (isDev(o)) switch (a->mSelector) {
    case kAudioObjectPropertyBaseClass: PUT(AudioClassID, kAudioObjectClassID); break; case kAudioObjectPropertyClass: PUT(AudioClassID, kAudioDeviceClassID); break; case kAudioObjectPropertyOwner: PUT(AudioObjectID, PLUGIN); break;
    case kAudioObjectPropertyName: STR(mic ? NAME : FEED); break; case kAudioObjectPropertyManufacturer: STR(CFSTR("Lumen")); break; case kAudioDevicePropertyDeviceUID: STR(mic ? UID_MIC : UID_FEED); break; case kAudioDevicePropertyModelUID: STR(CFSTR("LumenArcade")); break;
    case kAudioObjectPropertyOwnedObjects: case kAudioDevicePropertyStreams: LIST(AudioObjectID, mine ? 1 : 0, mic ? MIC_STREAM : FEED_STREAM); break; case kAudioObjectPropertyControlList: need = 0; break;
    case kAudioDevicePropertyTransportType: PUT(UInt32, kAudioDeviceTransportTypeVirtual); break; case kAudioDevicePropertyRelatedDevices: LIST(AudioObjectID, 1, o); break; case kAudioDevicePropertyClockDomain: PUT(UInt32, 0); break; case kAudioDevicePropertyDeviceIsAlive: PUT(UInt32, 1); break;
    case kAudioDevicePropertyDeviceIsRunning: { pthread_mutex_lock(&gLock); UInt32 r = gRun[mic ? 0 : 1] > 0; pthread_mutex_unlock(&gLock); PUT(UInt32, r); break; }
    case kAudioDevicePropertyDeviceCanBeDefaultDevice: PUT(UInt32, mic && !ot); break; case kAudioDevicePropertyDeviceCanBeDefaultSystemDevice: PUT(UInt32, 0); break; case kAudioDevicePropertyLatency: case kAudioDevicePropertySafetyOffset: PUT(UInt32, 0); break;
    case kAudioDevicePropertyNominalSampleRate: PUT(Float64, RATE); break; case kAudioDevicePropertyAvailableNominalSampleRates: { AudioValueRange r = { RATE, RATE }; PUT(AudioValueRange, r); break; } case kAudioDevicePropertyIsHidden: PUT(UInt32, !mic); break;
    case kAudioDevicePropertyPreferredChannelsForStereo: LIST(UInt32, 2, 1, 1); break; case kAudioDevicePropertyPreferredChannelLayout: { AudioChannelLayout l; memset(&l, 0, sizeof l); l.mChannelLayoutTag = kAudioChannelLayoutTag_UseChannelDescriptions; l.mNumberChannelDescriptions = 1; l.mChannelDescriptions[0].mChannelLabel = kAudioChannelLabel_Mono; PUT(AudioChannelLayout, l); break; }
    case kAudioDevicePropertyZeroTimeStampPeriod: PUT(UInt32, PERIOD); break; default: return kAudioHardwareUnknownPropertyError; }
  else if (isStream(o)) switch (a->mSelector) {
    case kAudioObjectPropertyBaseClass: PUT(AudioClassID, kAudioObjectClassID); break; case kAudioObjectPropertyClass: PUT(AudioClassID, kAudioStreamClassID); break; case kAudioObjectPropertyOwner: PUT(AudioObjectID, mic ? MIC : FEED_DEV); break; case kAudioObjectPropertyOwnedObjects: need = 0; break;
    case kAudioStreamPropertyIsActive: PUT(UInt32, 1); break; case kAudioStreamPropertyDirection: PUT(UInt32, mic); break; case kAudioStreamPropertyTerminalType: PUT(UInt32, mic ? kAudioStreamTerminalTypeMicrophone : kAudioStreamTerminalTypeSpeaker); break; case kAudioStreamPropertyStartingChannel: PUT(UInt32, 1); break; case kAudioStreamPropertyLatency: PUT(UInt32, 0); break;
    case kAudioStreamPropertyVirtualFormat: case kAudioStreamPropertyPhysicalFormat: PUT(AudioStreamBasicDescription, fmt()); break;
    case kAudioStreamPropertyAvailableVirtualFormats: case kAudioStreamPropertyAvailablePhysicalFormats: { AudioStreamRangedDescription r; r.mFormat = fmt(); r.mSampleRateRange.mMinimum = r.mSampleRateRange.mMaximum = RATE; PUT(AudioStreamRangedDescription, r); break; } default: return kAudioHardwareUnknownPropertyError; }
  else return kAudioHardwareBadObjectError;
  *got = need; return 0;
}
static Boolean has(AudioServerPlugInDriverRef d, AudioObjectID o, pid_t p, const AudioObjectPropertyAddress *a) { (void)d; (void)p; UInt32 n; return a && tell(o, a, 0, NULL, 0, &n, NULL) == 0; }
static OSStatus settable(AudioServerPlugInDriverRef d, AudioObjectID o, pid_t p, const AudioObjectPropertyAddress *a, Boolean *s) { if (!a || !s) return kAudioHardwareIllegalOperationError; if (!has(d, o, p, a)) return kAudioHardwareUnknownPropertyError; *s = (isDev(o) && a->mSelector == kAudioDevicePropertyNominalSampleRate) || (isStream(o) && (a->mSelector == kAudioStreamPropertyVirtualFormat || a->mSelector == kAudioStreamPropertyPhysicalFormat || a->mSelector == kAudioStreamPropertyIsActive)); return 0; }
static OSStatus size(AudioServerPlugInDriverRef d, AudioObjectID o, pid_t p, const AudioObjectPropertyAddress *a, UInt32 qn, const void *qd, UInt32 *n) { (void)d; (void)p; return a && n ? tell(o, a, qn, qd, 0, n, NULL) : kAudioHardwareIllegalOperationError; }
static OSStatus get(AudioServerPlugInDriverRef d, AudioObjectID o, pid_t p, const AudioObjectPropertyAddress *a, UInt32 qn, const void *qd, UInt32 room, UInt32 *n, void *out) { (void)d; (void)p; return a && n && out ? tell(o, a, qn, qd, room, n, out) : kAudioHardwareIllegalOperationError; }
/* there is only one format: anything else is refused */
static OSStatus set(AudioServerPlugInDriverRef d, AudioObjectID o, pid_t p, const AudioObjectPropertyAddress *a, UInt32 qn, const void *qd, UInt32 n, const void *v) { (void)qn; (void)qd; Boolean s = 0; OSStatus e = settable(d, o, p, a, &s); if (e) return e; if (!s) return kAudioHardwareUnsupportedOperationError; if (!v) return kAudioHardwareIllegalOperationError;
  if (a->mSelector == kAudioDevicePropertyNominalSampleRate) return n == sizeof(Float64) && *(const Float64 *)v == RATE ? 0 : kAudioDeviceUnsupportedFormatError; if (a->mSelector == kAudioStreamPropertyIsActive) return 0; const AudioStreamBasicDescription *f = v; return n == sizeof *f && f->mSampleRate == RATE && f->mChannelsPerFrame == 1 && f->mBitsPerChannel == 32 && f->mFormatID == kAudioFormatLinearPCM ? 0 : kAudioDeviceUnsupportedFormatError; }
/* ---------- sound ---------- */
static OSStatus start(AudioServerPlugInDriverRef d, AudioObjectID o, UInt32 c) { (void)d; (void)c; if (!isDev(o)) return kAudioHardwareBadObjectError; pthread_mutex_lock(&gLock); gRun[o == MIC ? 0 : 1]++; pthread_mutex_unlock(&gLock); return 0; }
static OSStatus stop(AudioServerPlugInDriverRef d, AudioObjectID o, UInt32 c) { (void)d; (void)c; if (!isDev(o)) return kAudioHardwareBadObjectError; pthread_mutex_lock(&gLock); UInt32 *r = &gRun[o == MIC ? 0 : 1]; if (*r) (*r)--; pthread_mutex_unlock(&gLock); return 0; }
/* both ends count from the same moment, so a place in time is the same place in the ring */
static OSStatus stamp(AudioServerPlugInDriverRef d, AudioObjectID o, UInt32 c, Float64 *t, UInt64 *h, UInt64 *seed) { (void)d; (void)c; if (!isDev(o)) return kAudioHardwareBadObjectError; const Float64 per = gTicks * PERIOD; const UInt64 n = (UInt64)((mach_absolute_time() - gAnchor) / per); *t = (Float64)n * PERIOD; *h = gAnchor + (UInt64)(n * per); *seed = 1; return 0; }
static OSStatus will(AudioServerPlugInDriverRef d, AudioObjectID o, UInt32 c, UInt32 op, Boolean *w, Boolean *place) { (void)d; (void)c; if (!isDev(o)) return kAudioHardwareBadObjectError; if (w) *w = (o == MIC && op == kAudioServerPlugInIOOperationReadInput) || (o == FEED_DEV && op == kAudioServerPlugInIOOperationWriteMix); if (place) *place = 1; return 0; }
static OSStatus side(AudioServerPlugInDriverRef d, AudioObjectID o, UInt32 c, UInt32 op, UInt32 n, const AudioServerPlugInIOCycleInfo *i) { (void)d; (void)o; (void)c; (void)op; (void)n; (void)i; return 0; }
static OSStatus work(AudioServerPlugInDriverRef d, AudioObjectID o, AudioObjectID s, UInt32 c, UInt32 op, UInt32 n, const AudioServerPlugInIOCycleInfo *i, void *a, void *b) {
  (void)d; (void)s; (void)c; (void)b; if (!i || !a) return 0; Float32 *p = a;
  if (o == FEED_DEV && op == kAudioServerPlugInIOOperationWriteMix) { SInt64 t = (SInt64)i->mOutputTime.mSampleTime; const SInt64 end = atomic_load(&gEnd); if (t > end || t < end - RING / 2) atomic_store(&gFrom, t); for (UInt32 k = 0; k < n; k++) gRing[(t + k) & (RING - 1)] = p[k]; atomic_store(&gEnd, t + n); }
  else if (o == MIC && op == kAudioServerPlugInIOOperationReadInput) { const SInt64 t = (SInt64)i->mInputTime.mSampleTime, end = atomic_load(&gEnd), from = atomic_load(&gFrom); for (UInt32 k = 0; k < n; k++) { const SInt64 x = t + k; p[k] = x < end && x >= from && x > end - RING / 2 ? gRing[x & (RING - 1)] : 0; } }
  return 0;
}
static AudioServerPlugInDriverInterface gI = { NULL, q, addRef, rel, init, noDev, noDestroy, client, client, config, config, has, settable, size, get, set, start, stop, stamp, will, side, work, side };
static AudioServerPlugInDriverInterface *gP = &gI;
static HRESULT q(void *d, REFIID id, LPVOID *out) { (void)d; if (!out) return E_POINTER; CFUUIDRef u = CFUUIDCreateFromUUIDBytes(NULL, id); const bool ok = CFEqual(u, IUnknownUUID) || CFEqual(u, kAudioServerPlugInDriverInterfaceUUID); CFRelease(u); if (!ok) { *out = NULL; return E_NOINTERFACE; } addRef(d); *out = &gP; return 0; }
__attribute__((visibility("default"))) void *LumenArcade_Create(CFAllocatorRef a, CFUUIDRef t) { (void)a; return CFEqual(t, kAudioServerPlugInTypeUUID) ? &gP : NULL; }
