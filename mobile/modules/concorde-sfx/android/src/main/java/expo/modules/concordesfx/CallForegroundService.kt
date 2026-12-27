package expo.modules.concordesfx

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.net.wifi.WifiManager
import android.os.Build
import android.os.IBinder
import android.os.PowerManager

/**
 * Serviço em primeiro plano enquanto você está numa call: sem ele o Android corta o microfone
 * e a conexão quando o app vai pro segundo plano (e a call cai). Mostra a notificação "Em call".
 */
class CallForegroundService : Service() {
  private var wakeLock: PowerManager.WakeLock? = null
  private var wifiLock: WifiManager.WifiLock? = null

  override fun onBind(intent: Intent?): IBinder? = null

  override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
    if (intent?.action == ACTION_LEAVE) {
      // o app sai da call (e para o serviço); se o app já não estiver rodando, só encerra
      val listener = leaveListener
      if (listener != null) listener() else {
        stopForegroundCompat()
        stopSelf()
      }
      return START_NOT_STICKY
    }
    val title = intent?.getStringExtra(EXTRA_TITLE) ?: "Em call no Concorde"
    val text = intent?.getStringExtra(EXTRA_TEXT) ?: "Toque pra voltar pra call"
    val notification = buildNotification(title, text)

    try {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
        var type = ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
        // o tipo "microfone" só pode ser usado com a permissão do mic já concedida
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R && hasMicPermission()) {
          type = type or ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE
        }
        startForeground(NOTIFICATION_ID, notification, type)
      } else {
        startForeground(NOTIFICATION_ID, notification)
      }
    } catch (e: Exception) {
      // o sistema recusou (ex.: app já em segundo plano): sem serviço, a call segue como antes
      stopSelf()
      return START_NOT_STICKY
    }
    acquireLocks()
    return START_NOT_STICKY
  }

  /**
   * Tela apagada: sem isso o Android segura a CPU e o Wi-Fi e o áudio da call engasga ou cai.
   * Fica preso só enquanto o serviço (a call) existir.
   */
  private fun acquireLocks() {
    try {
      if (wakeLock?.isHeld != true) {
        val power = getSystemService(Context.POWER_SERVICE) as PowerManager
        wakeLock = power.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "concorde:call").apply {
          setReferenceCounted(false)
          acquire(6 * 60 * 60 * 1000L)
        }
      }
      if (wifiLock?.isHeld != true) {
        val wifi = applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager
        @Suppress("DEPRECATION")
        val mode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) WifiManager.WIFI_MODE_FULL_LOW_LATENCY else WifiManager.WIFI_MODE_FULL_HIGH_PERF
        wifiLock = wifi.createWifiLock(mode, "concorde:call").apply {
          setReferenceCounted(false)
          acquire()
        }
      }
    } catch (e: Exception) {
      // sem trava: a call segue, só pode engasgar com a tela apagada
    }
  }

  private fun releaseLocks() {
    try { if (wakeLock?.isHeld == true) wakeLock?.release() } catch (e: Exception) {}
    try { if (wifiLock?.isHeld == true) wifiLock?.release() } catch (e: Exception) {}
    wakeLock = null
    wifiLock = null
  }

  override fun onDestroy() {
    releaseLocks()
    super.onDestroy()
  }

  /**
   * Fechou o app pelos recentes: a call continua (igual a um app de chamada); a notificação
   * fica com o botão "Sair da call" pra encerrar.
   */
  override fun onTaskRemoved(rootIntent: Intent?) {
    super.onTaskRemoved(rootIntent)
  }

  private fun hasMicPermission(): Boolean =
    checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED

  private fun stopForegroundCompat() {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
      stopForeground(STOP_FOREGROUND_REMOVE)
    } else {
      @Suppress("DEPRECATION")
      stopForeground(true)
    }
  }

  private fun buildNotification(title: String, text: String): Notification {
    val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && manager.getNotificationChannel(CHANNEL_ID) == null) {
      val channel = NotificationChannel(CHANNEL_ID, "Call em andamento", NotificationManager.IMPORTANCE_LOW)
      channel.description = "Aparece enquanto você está numa call de voz"
      channel.setShowBadge(false)
      manager.createNotificationChannel(channel)
    }

    val launch = packageManager.getLaunchIntentForPackage(packageName)?.apply {
      flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_REORDER_TO_FRONT
    }
    val pending = launch?.let {
      PendingIntent.getActivity(this, 0, it, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    }

    val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      Notification.Builder(this, CHANNEL_ID)
    } else {
      @Suppress("DEPRECATION")
      Notification.Builder(this)
    }
    val leaveIntent = PendingIntent.getService(
      this,
      1,
      Intent(this, CallForegroundService::class.java).setAction(ACTION_LEAVE),
      PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
    )
    @Suppress("DEPRECATION")
    val leaveAction = Notification.Action.Builder(0, "Sair da call", leaveIntent).build()
    return builder
      .setContentTitle(title)
      .setContentText(text)
      .setSmallIcon(applicationInfo.icon)
      .setOngoing(true)
      .setCategory(Notification.CATEGORY_CALL)
      .addAction(leaveAction)
      .apply { if (pending != null) setContentIntent(pending) }
      .build()
  }

  companion object {
    private const val CHANNEL_ID = "concorde-call"
    private const val NOTIFICATION_ID = 4210
    private const val EXTRA_TITLE = "title"
    private const val EXTRA_TEXT = "text"
    private const val ACTION_LEAVE = "expo.modules.concordesfx.LEAVE_CALL"

    /** Ligado pelo módulo enquanto o app (JS) está vivo. */
    @Volatile
    var leaveListener: (() -> Unit)? = null

    fun start(context: Context, title: String, text: String) {
      val intent = Intent(context, CallForegroundService::class.java)
        .putExtra(EXTRA_TITLE, title)
        .putExtra(EXTRA_TEXT, text)
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        context.startForegroundService(intent)
      } else {
        context.startService(intent)
      }
    }

    fun stop(context: Context) {
      context.stopService(Intent(context, CallForegroundService::class.java))
    }
  }
}
