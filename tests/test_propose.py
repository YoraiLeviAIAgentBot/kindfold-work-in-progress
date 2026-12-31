"""The map's proposals, through the real `git apply`. The cases stand in propose.mjs; without Node they are skipped."""
import os, shutil, subprocess, tempfile, unittest

HERE = os.path.dirname(os.path.abspath(__file__))
NODE = os.environ.get('NODE') or shutil.which('node')


@unittest.skipUnless(NODE and shutil.which('git'), 'needs node and git')
class Propose(unittest.TestCase):
    def test_all(self):
        with tempfile.TemporaryDirectory() as t:
            m = shutil.copy(os.path.join(HERE, '..', 'map', 'propose.js'), os.path.join(t, 'propose.mjs'))
            r = subprocess.run([NODE, os.path.join(HERE, 'propose.mjs'), m], capture_output=True, text=True, timeout=100)
        self.assertEqual((r.returncode, r.stderr), (0, ''), r.stdout + r.stderr); self.assertNotIn('WRONG', r.stdout)


if __name__ == '__main__': unittest.main()
