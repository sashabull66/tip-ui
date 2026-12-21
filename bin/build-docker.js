const fs = require('fs-extra');

const exec = async (command, args = []) => {
  const { execa } = await import('execa');
  console.log(`Executing command: ${command} ${args.join(' ')}`);

  try {
    const { stdout } = await execa(command, args, { stdio: 'inherit' });

    return stdout;
  } catch (error) {
    console.error(`Command failed: ${command} ${args.join(' ')}`);
    throw error;
  }
};

const getDockerBuildArgs = async ({ imageFullName }) =>
  [
    'build',
    '-f',
    './bin/Dockerfile',
    '--build-arg',
    'ROOT_LOCATION=.',
    '-t',
    imageFullName,
    '.',
  ].filter(Boolean);

const getBuildParamsFromArgs = () => {
  let imageName;
  let imageVersion;
  let dockerRegistry;
  let compiled;

  const commandLineArguments = process.argv.slice(2);

  commandLineArguments.forEach((arg) => {
    let [argName, argValue] = arg.split('=');

    argName = argName.toLowerCase().trim();
    argValue = argValue ? argValue.trim() : '';

    switch (argName) {
      case 'version':
        imageVersion = argValue;
        break;

      case 'name':
        imageName = argValue;
        break;

      case 'registry':
        dockerRegistry = argValue;
        break;

      case 'compiled':
        compiled = argValue === 'true';
        break;

      default:
        console.warn(`Unknown argument ${argName}`);
    }
  });

  const imageDockerRegistry = dockerRegistry ? `${dockerRegistry}/` : '';
  const imageFullName = `${imageDockerRegistry}${imageName}:${imageVersion}`;

  return {
    imageFullName,
    compiled: compiled || false,
  };
};

(async () => {
  const { imageFullName, compiled } = getBuildParamsFromArgs();

  try {
    console.log(`=== Build docker image ${imageFullName} ===`);
    console.time('=== Total time ===');

    if (!compiled) {
      console.time('Setting up time');
      await fs.remove('.next');
      console.timeEnd('Setting up time');

      console.time('Build application time');
      await exec('yarn', ['build']);
      console.timeEnd('Build application time');
    }

    console.time('Build docker image time');
    const dockerArgs = await getDockerBuildArgs({ imageFullName });
    await exec('docker', dockerArgs);
    console.timeEnd('Build docker image time');

    console.timeEnd('=== Total time ===');
  } catch (err) {
    console.error('Error during docker-build:', err.message);
    process.exit(1);
  }
})();
