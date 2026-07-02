import { css } from '@emotion/css';

import { type GrafanaTheme2 } from '@grafana/data';
import { t } from '@grafana/i18n';
import { config } from '@grafana/runtime';
import { Button, useStyles2 } from '@grafana/ui';

import { type FormModel } from './LoginCtrl';

const DEFAULT_DEV_USER = 'admin';
const DEFAULT_DEV_PASSWORD = 'admin';

interface Props {
  onLogin: (data: FormModel) => void;
  isLoggingIn: boolean;
}

export const isDevLoginEnabled = () => config.buildInfo.env === 'development';

export const DevLoginButton = ({ onLogin, isLoggingIn }: Props) => {
  const styles = useStyles2(getStyles);

  if (!isDevLoginEnabled()) {
    return null;
  }

  return (
    <Button
      type="button"
      variant="secondary"
      fill="outline"
      className={styles.button}
      disabled={isLoggingIn}
      onClick={() => onLogin({ user: DEFAULT_DEV_USER, password: DEFAULT_DEV_PASSWORD })}
    >
      {t('login.dev-login-button', 'Log in as admin (dev)')}
    </Button>
  );
};

const getStyles = (theme: GrafanaTheme2) => ({
  button: css({
    justifyContent: 'center',
    width: '100%',
    marginTop: theme.spacing(1),
  }),
});
